import { describe, expect, it } from "vitest";
import { site } from "@/content/site";

describe("site data", () => {
  it("has a name, title and email", () => {
    expect(site.name).not.toBe("");
    expect(site.title).not.toBe("");
    expect(site.email).not.toBe("");
  });

  it("only links to web or mail addresses", () => {
    for (const link of site.links) {
      expect(link.href).toMatch(/^(https?:|mailto:)/);
    }
  });

  it("points the resume at the PDF in public/", () => {
    expect(site.resumeHref).toBe("/resume.pdf");
  });

  it("has at least one job, skill group and education entry", () => {
    expect(site.jobs.length).toBeGreaterThan(0);
    expect(site.skills.length).toBeGreaterThan(0);
    expect(site.education.length).toBeGreaterThan(0);
  });
});
