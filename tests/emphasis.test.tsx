import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Emphasis } from "@/components/emphasis";
import { site } from "@/content/site";

describe("Emphasis", () => {
  it("sets *starred* words in serif italic and leaves the rest as plain text", () => {
    const { container } = render(<p><Emphasis text="Bringing that to product *strategy* and *design*." /></p>);
    const ems = [...container.querySelectorAll("em")];
    expect(ems.map((e) => e.textContent)).toEqual(["strategy", "design"]);
    for (const em of ems) expect(em.className).toMatch(/font-serif/);
    expect(container.textContent).toBe("Bringing that to product strategy and design.");
  });

  it("home intro emphasises design, then strategy", () => {
    expect(site.intro).toBe(
      "Business student specializing in how AI and technology make teams work better and faster. Now bringing that to product *design* and *strategy*.",
    );
  });
});
