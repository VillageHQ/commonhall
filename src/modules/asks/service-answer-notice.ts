import "server-only";

import { eq, inArray } from "drizzle-orm";

import { user } from "../../platform/database/auth-schema.ts";
import type { Database, Transaction } from "../../platform/database/client.ts";
import { readFirstName } from "../../platform/design/avatar-identity.ts";
import { clipLine, describeEmailFoot, renderPlainTextHtml, toSingleLine } from "../../platform/email/email-text.ts";
import { EMAIL_KINDS } from "../../platform/email/kinds.ts";
import { queueEmail, type EmailBranding } from "../../platform/email/outbox.ts";
import { sendQueuedEmailsSoon } from "../../platform/email/outbox-sender.ts";
import type { Environment } from "../../platform/environment.ts";
import { resolveAppUrl } from "../../platform/http/app-url.ts";
import { NOTIFICATION_KINDS } from "../../platform/notifications/contract.ts";
import { notifySoon } from "../../platform/notifications/notify.ts";
import { removeBidiControls } from "../../platform/text/safe-text.ts";
import { toAskPage } from "./contract.ts";

// A public answer under someone's ask tells the asker, as "I can help" does: one email (through the outbox, in the
// answer's transaction, once per answer) and one alert after it is saved. The asker answering their own ask hears nothing.

const ASK_IN_EMAIL_LENGTH = 160;

export type AnswerNotice = { askId: string; answerId: string; askTitle: string; authorId: string; answererId: string; body: string };

type AnswerEmail = { communityName: string; authorName: string; answererName: string; askTitle: string; body: string; link: string };

export function renderAskAnsweredEmail({ communityName, authorName, answererName, askTitle, body, link }: AnswerEmail) {
  const answerer = readFirstName(answererName);
  const text = [
    `Hi ${readFirstName(authorName)},`,
    "",
    `${answererName} answered your ask.`,
    "",
    `Your ask: ${clipLine(askTitle, ASK_IN_EMAIL_LENGTH)}`,
    "",
    `${answerer} wrote:`,
    "",
    `  ${body.split("\n").join("\n  ")}`,
    "",
    `Open the ask to reply or mark it answered: ${link}`,
    "",
    describeEmailFoot(communityName),
  ].join("\n");
  return { subject: `${answerer} answered your ask`, html: renderPlainTextHtml(text), text };
}

async function readNames(transaction: Transaction, authorId: string, answererId: string) {
  const rows = await transaction.select({ id: user.id, name: user.name, email: user.email }).from(user).where(inArray(user.id, [authorId, answererId]));
  return { author: rows.find(({ id }) => id === authorId) ?? null, answerer: rows.find(({ id }) => id === answererId) ?? null };
}

// Queued inside the answer's transaction, so the email goes out only with a saved answer. True when one was queued.
// `branding`: read before the transaction (readEmailBranding); null when email is off.
export async function queueAskAnsweredEmail(transaction: Transaction, environment: Environment, branding: EmailBranding | null, notice: AnswerNotice) {
  if (!branding || notice.authorId === notice.answererId) return false;
  const { author, answerer } = await readNames(transaction, notice.authorId, notice.answererId);
  if (!author || !answerer) return false;
  const queued = await queueEmail(transaction, environment, {
    kind: EMAIL_KINDS.askAnswered,
    to: author.email,
    memberId: author.id,
    dedupeKey: `ask-answered-${notice.answerId}`,
    ...renderAskAnsweredEmail({
      communityName: branding.name,
      authorName: toSingleLine(author.name),
      answererName: toSingleLine(answerer.name),
      askTitle: notice.askTitle,
      body: notice.body,
      link: `${resolveAppUrl(environment)}${toAskPage(notice.askId)}`,
    }),
  });
  return Boolean(queued);
}

// After the answer is saved: send the queued email soon, and the alert (never the words: a lock screen shows it).
export function sendAskAnsweredNotice(database: Database, environment: Environment, notice: AnswerNotice, isEmailQueued: boolean) {
  if (notice.authorId === notice.answererId) return;
  if (isEmailQueued) sendQueuedEmailsSoon(database, environment);
  notifySoon(
    async () => {
      const [answerer] = await database.select({ name: user.name }).from(user).where(eq(user.id, notice.answererId));
      const name = removeBidiControls(answerer?.name ?? "A member");
      return {
        userIds: [notice.authorId],
        kind: NOTIFICATION_KINDS.answer,
        title: `${name} answered your ask`,
        body: `${name} answered your ask. Open it to read the answer.`,
        url: toAskPage(notice.askId),
        fromUserId: notice.answererId,
      };
    },
    { database, environment },
  );
}
