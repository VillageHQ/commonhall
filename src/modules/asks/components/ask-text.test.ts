import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { describe, expect, it } from "vitest";

// The repair round on PR #136: on the ask's own page the details lost their line breaks and typed links looked like
// text, because their styles sat in asks.css, which only the board loads. The shared text part carries its own sheet,
// so every page that shows an ask's text (board card, ask page, Today) gets the same look.
const HERE = import.meta.dirname;

function readRule(css: string, selector: string) {
  const start = css.indexOf(`${selector} {`);
  return start < 0 ? "" : css.slice(start, css.indexOf("}", start));
}

describe("the ask's text styles", () => {
  const component = readFileSync(resolve(HERE, "ask-text.tsx"), "utf8");
  const css = readFileSync(resolve(HERE, "ask-text.css"), "utf8");

  it("load with the shared component itself, not only with the board", () => {
    expect(component).toContain('import "./ask-text.css";');
  });

  it("keep the details' line breaks and draw typed links as links", () => {
    expect(readRule(css, ".ak-detail")).toContain("white-space: pre-line");
    const link = readRule(css, "a.ak-typed-link");
    expect(link).toContain("text-decoration: underline");
    expect(link).toContain("color: var(--brand-emphasis)");
  });
});
