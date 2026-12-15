// @vitest-environment node
// Checks the prerendered HTML. Run `npm run build` first, then `npm run test:routes`.
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const APP = path.join(process.cwd(), ".next/server/app");

function page(route: string): string {
  const file = path.join(APP, `${route}.html`);
  expect(fs.existsSync(file), `${route}.html should be prerendered`).toBe(true);
  return fs.readFileSync(file, "utf8");
}

function main(html: string): string {
  return html.slice(html.indexOf("<main"), html.indexOf("</main>"));
}

const countH1 = (html: string) => (html.match(/<h1[\s>]/g) ?? []).length;

describe("top-level pages", () => {
  it.each(["index", "about", "experience", "contact"])("%s has exactly one h1", (route) => {
    expect(countH1(page(route))).toBe(1);
  });

  it("home lists featured work and links to every section", () => {
    const html = main(page("index"));
    expect(html).toContain("Selected work");
    expect(html).toContain('href="/work"');
    expect(html).toContain('href="/about"');
    expect(html).toContain('href="/experience"');
    expect(html).toContain('href="/work/placeholder-strategy"');
  });

  it("experience and contact link to the resume", () => {
    expect(main(page("experience"))).toContain('href="/resume.pdf"');
    expect(main(page("contact"))).toContain('href="/resume.pdf"');
  });

  it("has a resume PDF and a not-found page", () => {
    expect(fs.existsSync(path.join(process.cwd(), "public/resume.pdf"))).toBe(true);
    expect(page("_not-found")).toContain('href="/"');
  });
});

describe("fonts", () => {
  it("never bundles SF Pro", () => {
    const media = path.join(process.cwd(), ".next/static/media");
    const files = fs.existsSync(media) ? fs.readdirSync(media) : [];
    expect(files.filter((f) => /sf/i.test(f) && /\.(woff2?|otf|ttf)$/.test(f))).toEqual([]);
  });
});
