"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { AskText } from "./ask-text";

// An ask's body in a list: its line, then its details, cut at 4 lines, with "more" (to the ask's page) only when
// something was cut. The text links to the ask's page; a typed https link opens itself.
export function ClampedBody({ href, text, detail = null, className = "ak-body" }: { href: string; text: string; detail?: string | null; className?: string }) {
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const [isCut, setIsCut] = useState(false);
  useEffect(() => {
    const body = bodyRef.current;
    if (!body) return;
    const measure = () => setIsCut(body.scrollHeight > body.clientHeight + 1);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(body);
    return () => observer.disconnect();
  }, [text, detail]);
  return (
    <>
      <p ref={bodyRef} className={`${className} ak-clamp`}>
        <AskText text={text} pageHref={href} />
        {detail ? (
          <>
            <br />
            <span className="ak-detail">
              <AskText text={detail} pageHref={href} />
            </span>
          </>
        ) : null}
      </p>
      {isCut ? (
        <Link className="ak-more" href={href}>
          more<span className="fh-sr"> of this ask</span>
        </Link>
      ) : null}
    </>
  );
}
