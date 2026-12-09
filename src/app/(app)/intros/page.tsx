import type { Metadata } from "next";

import { PageHeader } from "@/components/page-header";
import { IntrosList } from "@/modules/intros/components/intros-list";
import { introsManifest } from "@/modules/intros/manifest";
import { readIntroBoard } from "@/modules/intros/reads";
import { readIntrosForTarget } from "@/modules/intros/reads-target-member";
import { requireMember } from "@/platform/auth/session";
import { getDatabase } from "@/platform/database/client";
import { modulePage } from "@/platform/modules/module-page";

export const metadata: Metadata = { title: "Intros" };

// The Intros tab (restore-tabs): the intros you asked for and the asks waiting for your yes, the same list the Inbox
// shows under its Intros filter. An intro's own page is /intros/<id>.
export default modulePage(introsManifest, async function IntrosPage() {
  const member = await requireMember();
  const database = getDatabase();
  const [board, forYou] = await Promise.all([readIntroBoard(database, member.id), readIntrosForTarget(database, member.id)]);
  return (
    <>
      <PageHeader title="Intros" />
      <IntrosList board={board} forYou={forYou} />
    </>
  );
});
