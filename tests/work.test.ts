// @vitest-environment node
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  getAdjacent,
  getAllCaseStudies,
  getCaseStudy,
  getFeatured,
} from "@/lib/work";

const FIX = path.join(__dirname, "fixtures/work");
const BAD = path.join(__dirname, "fixtures/work-bad");
const MISMATCH = path.join(__dirname, "fixtures/work-mismatch");
const TYPO = path.join(__dirname, "fixtures/work-typo");
const NOYEAR = path.join(__dirname, "fixtures/work-noyear");

describe("case study loader", () => {
  it("returns all case studies sorted by order", () => {
    expect(getAllCaseStudies(FIX).map((s) => s.slug)).toEqual(["a", "b", "c"]);
  });

  it("returns only featured case studies, in order", () => {
    expect(getFeatured(FIX).map((s) => s.slug)).toEqual(["a", "b"]);
  });

  it("reads an optional product video and its poster image", () => {
    expect(getCaseStudy("b", FIX)).toMatchObject({ video: "/work/b.mp4", poster: "/work/b.jpg" });
    expect(getCaseStudy("a", FIX)?.video).toBeUndefined();
  });

  it("finds a case study by slug, with repo only when set", () => {
    expect(typeof getCaseStudy("b", FIX)?.repo).toBe("string");
    expect(getCaseStudy("a", FIX)?.repo).toBeUndefined();
  });

  it("returns null for an unknown slug", () => {
    expect(getCaseStudy("nope", FIX)).toBeNull();
  });

  it("gives the first case study only a next neighbour", () => {
    const { prev, next } = getAdjacent("a", FIX);
    expect(prev).toBeNull();
    expect(next?.slug).toBe("b");
  });

  it("gives the last case study only a previous neighbour", () => {
    const { prev, next } = getAdjacent("c", FIX);
    expect(prev?.slug).toBe("b");
    expect(next).toBeNull();
  });

  it("fails with the file and field named when frontmatter is invalid", () => {
    expect(() => getAllCaseStudies(BAD)).toThrow(/bad\.mdx[\s\S]*role/);
  });

  it("fails with the file named when slug differs from the filename", () => {
    expect(() => getAllCaseStudies(MISMATCH)).toThrow(/mismatch\.mdx/);
  });

  it("fails on a misspelled field instead of ignoring it", () => {
    expect(() => getAllCaseStudies(TYPO)).toThrow(/typo\.mdx[\s\S]*Repo/);
  });

  it("fails when year is left empty", () => {
    expect(() => getAllCaseStudies(NOYEAR)).toThrow(/noyear\.mdx[\s\S]*year/);
  });

  it("loads the site's real case studies without errors", () => {
    expect(getAllCaseStudies().length).toBeGreaterThan(0);
  });

  it("strips the frontmatter from the body", () => {
    const body = getCaseStudy("a", FIX)!.body;
    expect(body).not.toContain("---");
    expect(body).toContain("## Heading A");
  });
});
