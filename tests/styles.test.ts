// @vitest-environment node
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const css = fs.readFileSync(path.join(process.cwd(), "app/globals.css"), "utf8");

describe("link styles", () => {
  it("underlines links in the muted grey so they are visible at rest", () => {
    const rule = css.match(/\ba\s*\{[^}]*\}/)?.[0] ?? "";
    expect(rule).toContain("text-decoration-color: var(--color-muted)");
  });
});
