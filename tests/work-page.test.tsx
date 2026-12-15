// @vitest-environment node
import { describe, expect, it } from "vitest";
import CaseStudyPage, { generateStaticParams } from "@/app/work/[slug]/page";

describe("case study page", () => {
  it("prerenders every case study", async () => {
    expect(await generateStaticParams()).toEqual([
      { slug: "placeholder-strategy" },
      { slug: "placeholder-design" },
    ]);
  });

  it("shows the 404 page for an unknown slug", async () => {
    await expect(
      CaseStudyPage({ params: Promise.resolve({ slug: "does-not-exist" }) }),
    ).rejects.toMatchObject({ digest: expect.stringContaining("404") });
  });
});
