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
  it("keeps contact links in a small footer, stacked, each with an icon", () => {
    const html = page("index");
    const footer = html.slice(html.indexOf("<footer"), html.indexOf("</footer>"));
    expect(footer).toMatch(/<footer[^>]*id="contact"/);
    expect(footer).not.toMatch(/Let(&#x27;|&apos;|')s talk/);
    expect(footer).toContain("mailto:");
    expect(footer).not.toContain('href="/resume.pdf"');
    expect(footer).toMatch(/<ul class="[^"]*flex-col/);
    expect((footer.match(/<svg/g) ?? []).length).toBe(3);
    expect(footer).toMatch(/<h2[^>]*>Connect<\/h2>/);
  });

  it("has a Connect with me text link under the intro that scrolls to the footer", () => {
    expect(main(page("index"))).toMatch(
      /<a[^>]*href="#contact"[^>]*class="arrow-link[^"]*"[^>]*><span class="nav-underline">Connect with me</,
    );
  });

  it.each([
    ["index", "Matthew Koo | Product, Strategy, &amp; AI Solutions"],
    ["experience", "Experience"],
    ["work", "Work"],
    ["work/placeholder-strategy", "[Project title A]"],
  ])("names the %s tab just %s", (route, title) => {
    expect(page(route)).toContain(`<title>${title}</title>`);
  });

  it("uses the MK icon in the browser tab", () => {
    const head = page("index").split("</head>")[0];
    expect(head).toMatch(/<link rel="icon" href="\/icon\.png[^"]*"[^>]*type="image\/png"/);
    expect(head).toMatch(/<link rel="apple-touch-icon" href="\/apple-icon\.png/);
    expect(head).not.toContain("favicon.ico");
  });

  it("uses an MK mark, labelled with the name, as the home link", () => {
    const html = page("experience");
    const header = html.slice(html.indexOf("<header"), html.indexOf("</header>"));
    const home = header.match(/<a[^>]*href="\/"[^>]*>[\s\S]*?<\/a>/)?.[0] ?? "";
    expect(home).toContain('aria-label="Matthew Koo"');
    expect(home).toContain('class="mk-mark');
    expect(home).toMatch(/<span[^>]*class="mk-text[^"]*"[^>]*>MK<\/span>/);
    expect(home).not.toContain("<polygon");
    expect(home).not.toMatch(/>Matthew Koo</);
  });

  it("swaps the Contact page for a Resume link in the nav", () => {
    const html = page("index");
    const header = html.slice(html.indexOf("<header"), html.indexOf("</header>"));
    expect(header).toMatch(/href="\/resume\.pdf"[^>]*>Resume</);
    expect(header).not.toContain('href="/contact"');
    expect(fs.existsSync(path.join(APP, "contact.html"))).toBe(false);
  });

  it("plays the intro and rises headings on every page", () => {
    for (const route of ["index", "experience", "work"]) {
      const html = page(route);
      expect(html).toContain('class="intro"');
      expect(main(html)).toContain('class="rise-word"');
    }
  });

  it.each(["index", "experience", "work"])("%s has exactly one h1", (route) => {
    expect(countH1(page(route))).toBe(1);
  });

  it("home lists featured work and links to every section", () => {
    const html = main(page("index"));
    expect(html).toContain("Selected work");
    expect(html).toContain('href="/work"');
    expect(html).toContain('href="/experience"');
    expect(html).toContain('href="/work/placeholder-strategy"');
  });

  it("has no About page, and nothing links to one", () => {
    expect(fs.existsSync(path.join(process.cwd(), ".next/server/app/about.html"))).toBe(false);
    for (const route of ["index", "experience", "work"]) {
      expect(page(route)).not.toContain('href="/about"');
    }
  });

  it("home awards expand to show the details", () => {
    const awards = main(page("index")).split('id="home-awards"')[1] ?? "";
    expect(awards).toMatch(/<details[^>]*class="award[^"]*"/);
    expect(awards).toMatch(/<summary[\s\S]*?3rd place[\s\S]*?Data Hero[\s\S]*?<\/summary>/);
    expect(awards).toContain("10-person team");
    expect(awards).toContain("Power BI");
  });

  it("home nests the academic honours under the degree, not in awards", () => {
    const home = main(page("index"));
    const awards = home.split('id="home-awards"')[1]?.split("</section>")[0] ?? "";
    const education = home.split('id="home-education"')[1]?.split("</section>")[0] ?? "";
    expect(awards).not.toContain("Dean&#x27;s List");
    expect(education).toContain("Dean&#x27;s List");
    expect(education).toContain("TRSM Top 10% Student");
  });

  it("education sits under awards on home, not on the experience page", () => {
    const home = main(page("index"));
    expect(home).toContain('id="home-education"');
    expect(home.indexOf('id="home-education"')).toBeGreaterThan(home.indexOf('id="home-awards"'));
    expect(home.split('id="home-education"')[1]).toContain("Toronto Metropolitan University");
    expect(main(page("experience"))).not.toContain('id="education"');
  });

  it("serves the portrait at high quality", () => {
    expect(main(page("index"))).toMatch(/portrait\.jpg[^"]*q=90/);
  });

  it("home shows the portrait in the hero, awards instead of about", () => {
    const html = main(page("index"));
    expect(html).toMatch(/<img[^>]*alt="Matthew Koo[^"]*"[^>]*>/);
    expect(html).toContain("portrait.jpg");
    expect(html).toContain("Awards");
    expect(html).toContain("3rd place");
    expect(html).toContain("Data Hero");
    expect(html).not.toContain('id="home-about"');
    expect(html).not.toContain("Athlete. Adventurer. Achiever.");
  });

  it("experience lists design, research and AI building skills", () => {
    const skills = main(page("experience")).split('id="skills"')[1] ?? "";
    for (const item of ["Design &amp; Research", "Figma", "Miro", "User research", "Prototyping", "AI &amp; Development", "OpenAI / Codex", "Cross-functional collaboration", "Requirements gathering"]) {
      expect(skills).toContain(item);
    }
    for (const gone of ["AI-assisted prototyping", "AI-assisted app development", "Process improvement", "Stakeholder collaboration", "Requirements &amp; UAT", "Automation", "Selenium", "Automated testing"]) {
      expect(skills).not.toContain(gone);
    }
  });

  it("experience leaves the resume to the nav", () => {
    expect(main(page("experience"))).not.toContain('href="/resume.pdf"');
  });

  it("has a resume PDF and a not-found page", () => {
    expect(fs.existsSync(path.join(process.cwd(), "public/resume.pdf"))).toBe(true);
    expect(page("_not-found")).toContain('href="/"');
  });
});

describe("work pages", () => {
  const strategy = () => page("work/placeholder-strategy");
  const design = () => page("work/placeholder-design");

  it("work list has one h1 and lists every case study", () => {
    const html = page("work");
    expect(countH1(html)).toBe(1);
    expect(html).toContain('href="/work/placeholder-strategy"');
    expect(html).toContain('href="/work/placeholder-design"');
  });

  it.each(["placeholder-strategy", "placeholder-design"])(
    "%s has one h1, the four quick points and the reflection",
    (slug) => {
      const html = main(page(`work/${slug}`));
      expect(countH1(html)).toBe(1);
      for (const label of ["Why it mattered", "What I did", "The call I made", "What changed"]) {
        expect(html).toContain(label);
      }
      expect(html).toMatch(/What I(&#x27;|')d do differently/);
    },
  );

  it("links to GitHub only when the case study has a repo", () => {
    expect(main(strategy())).toContain(
      'href="https://github.com/mattKooGIT/personal-portfolio-website"',
    );
    expect(main(design())).not.toContain("github.com/");
  });

  it("shows the cover image when a case study has one", () => {
    expect(main(design())).toMatch(/<img[^>]*src="\/work\/placeholder-cover\.svg"/);
    expect(main(strategy())).not.toContain("<img");
  });

  it("shows only the neighbours that exist", () => {
    expect(main(strategy())).toContain("Next");
    expect(main(strategy())).not.toContain("Previous");
    expect(main(design())).toContain("Previous");
    expect(main(design())).not.toMatch(/>Next</);
  });
});

describe("fonts", () => {
  it("never bundles SF Pro", () => {
    const media = path.join(process.cwd(), ".next/static/media");
    const files = fs.existsSync(media) ? fs.readdirSync(media) : [];
    expect(files.filter((f) => /sf/i.test(f) && /\.(woff2?|otf|ttf)$/.test(f))).toEqual([]);
  });
});
