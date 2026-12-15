// @vitest-environment node
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const css = fs.readFileSync(path.join(process.cwd(), "app/globals.css"), "utf8");

describe("dark mode palette", () => {
  it("swaps the colour tokens when the page is dark", () => {
    const rule = css.match(/\[data-theme="dark"\]\s*\{[^}]*\}/)?.[0] ?? "";
    expect(rule).toContain("--color-bg: #0a0a0a");
    expect(rule).toContain("--color-fg: #f5f5f7");
    expect(rule).toContain("color-scheme: dark");
  });
});

describe("nav underline", () => {
  it("slides a line in on hover and keeps it under the current page", () => {
    expect(css).toMatch(/\.nav-underline::after\s*\{[^}]*transform:\s*scaleX\(0\)/);
    expect(css).toMatch(/\.nav-underline:hover::after[^{]*\{[^}]*scaleX\(1\)/);
    expect(css).toMatch(/\.nav-underline\[aria-current="page"\]::after/);
  });

  it("does not animate for visitors who prefer reduced motion", () => {
    expect(css).toMatch(
      /prefers-reduced-motion:\s*reduce\)\s*\{[^}]*\.nav-underline::after\s*\{[^}]*transition:\s*none/,
    );
  });
});

describe("link styles", () => {
  it("underlines links in the muted grey so they are visible at rest", () => {
    const rule = css.match(/\ba\s*\{[^}]*\}/)?.[0] ?? "";
    expect(rule).toContain("text-decoration-color: var(--color-muted)");
  });
});
