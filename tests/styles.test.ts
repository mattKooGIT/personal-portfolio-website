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

describe("motion", () => {
  it("rises heading words out of a mask", () => {
    expect(css).toMatch(/\.rise-mask\s*\{[^}]*overflow:\s*(hidden|clip)/);
    expect(css).toMatch(/\.rise-word\s*\{[^}]*animation:[^;]*rise/);
  });

  it("holds the words until the intro hands off", () => {
    expect(css).toMatch(/\[data-intro="play"\][^{]*\.rise-word\s*\{[^}]*animation-play-state:\s*paused/);
  });

  it("only shows the intro overlay while it plays", () => {
    expect(css).toMatch(/\.intro\s*\{[^}]*display:\s*none/);
    expect(css).toMatch(/\[data-intro\][^{]*\.intro\s*\{[^}]*display:\s*flex/);
  });

  it("slides pages forward and back", () => {
    expect(css).toContain("::view-transition-old(.nav-forward)");
    expect(css).toContain("::view-transition-new(.nav-back)");
  });

  it("turns all of it off for visitors who prefer reduced motion", () => {
    const reduced = css.slice(css.lastIndexOf("@media (prefers-reduced-motion: reduce)"));
    expect(reduced).toMatch(/\.rise-word[^{]*\{[^}]*animation:\s*none/);
    expect(reduced).toMatch(/::view-transition-[^{]*\{[^}]*animation:\s*none/);
  });
});

describe("hover effects", () => {
  it("spotlights the project row under the cursor and fades the rest", () => {
    expect(css).toMatch(/\.work-rows:hover\s*>\s*li:not\(:hover\)\s*\{[^}]*opacity/);
    expect(css).toMatch(/\.work-row:hover \.work-title[^{]*\{[^}]*translateX/);
    expect(css).toMatch(/\.work-row:hover \.work-arrow[^{]*\{[^}]*translateX/);
  });

  it("slides an underline under arrow links and nudges the arrow", () => {
    expect(css).toMatch(/\.arrow-link:hover \.nav-underline::after[^{]*\{[^}]*scaleX\(1\)/);
    expect(css).toMatch(/\.arrow-link:hover \.arrow[^{]*\{[^}]*translateX/);
  });
});

describe("page content rise", () => {
  it("keeps page content hidden until the rise takes over", () => {
    expect(css).toMatch(/\.rise-pending main\s*\{[^}]*visibility:\s*hidden/);
    expect(css).toMatch(/\.rise-pending \.rise-word\s*\{[^}]*animation-play-state:\s*paused/);
  });
});

describe("work carousel", () => {
  it("is a swipeable row on phones and without JavaScript", () => {
    expect(css).toMatch(/\.carousel-track\s*\{[^}]*overflow-x:\s*auto/);
    expect(css).toMatch(/\.carousel-track\s*\{[^}]*scroll-snap-type:\s*x/);
  });

  it("dims the projects that are not in focus once pinned", () => {
    expect(css).toMatch(/\.is-pinned \.carousel-card\[data-dim\][^{]*\{[^}]*opacity/);
  });
});

describe("scrollbar", () => {
  it("is a thin line with no track in Chrome, Edge and Safari", () => {
    expect(css).toMatch(/::-webkit-scrollbar\s*\{[^}]*width:\s*[1-6]px/);
    expect(css).toMatch(/::-webkit-scrollbar-track\s*\{[^}]*background:\s*transparent/);
    expect(css).toMatch(/::-webkit-scrollbar-thumb\s*\{[^}]*background:\s*var\(--color-/);
  });

  it("uses the thin native scrollbar in Firefox only", () => {
    expect(css).toMatch(/@supports \(-moz-appearance: none\)\s*\{[^}]*scrollbar-width:\s*thin/);
  });
});

describe("ascii background layer", () => {
  it("sits fixed behind content and never takes clicks", () => {
    expect(css).toMatch(/\.ascii-bg\s*\{[^}]*position:\s*fixed[^}]*\}/);
    expect(css).toMatch(/\.ascii-bg\s*\{[^}]*z-index:\s*-1[^}]*\}/);
    expect(css).toMatch(/\.ascii-bg\s*\{[^}]*pointer-events:\s*none[^}]*\}/);
  });
});

describe("click sparks layer", () => {
  it("floats over the page without blocking clicks", () => {
    expect(css).toMatch(/\.click-sparks\s*\{[^}]*position:\s*fixed[^}]*\}/);
    expect(css).toMatch(/\.click-sparks\s*\{[^}]*pointer-events:\s*none[^}]*\}/);
  });
});
