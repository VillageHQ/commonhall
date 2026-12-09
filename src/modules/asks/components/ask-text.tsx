import Link from "next/link";
import type { ReactNode } from "react";

import { splitIntoSegments, TEXT_SEGMENTS } from "@/platform/text/post-text";

import "./ask-text.css";

const LINK_RELATIONSHIP = "noopener noreferrer";

// A link someone typed into an ask, its details or an answer: https only, a new tab, no opener. React escapes the
// rest, so typed markup stays plain text.
function TypedLink({ href, text }: { href: string; text: string }) {
  return (
    <a className="ak-typed-link" href={href} target="_blank" rel={LINK_RELATIONSHIP}>
      {text}
      <span className="fh-sr"> (opens in a new tab)</span>
    </a>
  );
}

// Text with its https links clickable. `pageHref`: the rest of the text links to the ask's page (the board card),
// so a typed link never sits inside another link.
export function AskText({ text, pageHref }: { text: string; pageHref?: string }): ReactNode {
  return splitIntoSegments(text, { isHttpsOnly: true }).map((segment, position) => {
    if (segment.kind === TEXT_SEGMENTS.link) return <TypedLink key={position} href={segment.href} text={segment.text} />;
    return pageHref ? (
      <Link key={position} href={pageHref}>
        {segment.text}
      </Link>
    ) : (
      segment.text
    );
  });
}
