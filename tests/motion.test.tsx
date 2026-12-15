import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { IntroLoader } from "@/components/intro-loader";
import { RiseWords } from "@/components/rise-words";
import { site } from "@/content/site";
import { INTRO_KEY, introInitScript } from "@/lib/intro";
import { slideDirection } from "@/lib/slide";

const html = () => document.documentElement;

function mockReducedMotion(reduce: boolean) {
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches: reduce && query.includes("reduce"),
    media: query,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }));
}

describe("intro start-up script", () => {
  beforeEach(() => {
    sessionStorage.clear();
    delete html().dataset.intro;
    mockReducedMotion(false);
  });

  it("plays the intro on the first page of a visit", () => {
    new Function(introInitScript)();
    expect(html().dataset.intro).toBe("play");
  });

  it("skips the intro once it has played this visit", () => {
    sessionStorage.setItem(INTRO_KEY, "1");
    new Function(introInitScript)();
    expect(html().dataset.intro).toBeUndefined();
  });

  it("skips the intro for visitors who prefer reduced motion", () => {
    mockReducedMotion(true);
    new Function(introInitScript)();
    expect(html().dataset.intro).toBeUndefined();
  });
});

describe("IntroLoader", () => {
  it("flickers through the four roles, then the name", () => {
    expect(site.loaderRoles).toEqual(["Strategist", "Designer", "Builder", "Athlete"]);
    const { container } = render(<IntroLoader />);
    const overlay = container.firstElementChild as HTMLElement;
    expect(overlay).toHaveAttribute("aria-hidden", "true");
    const words = [...overlay.querySelectorAll("[data-intro-word]")].map((el) => el.textContent);
    expect(words).toEqual([...site.loaderRoles, site.name]);
  });
});

describe("RiseWords", () => {
  it("keeps the heading readable as one phrase", () => {
    render(<RiseWords as="h1" text="Matthew Koo" />);
    expect(screen.getByRole("heading", { level: 1, name: "Matthew Koo" })).toBeInTheDocument();
  });

  it("wraps each word in its own mask, staggered in order", () => {
    const { container } = render(<RiseWords as="h1" text="Page not found" />);
    const words = [...container.querySelectorAll(".rise-word")] as HTMLElement[];
    expect(words.map((w) => w.textContent)).toEqual(["Page", "not", "found"]);
    expect(words.map((w) => w.style.getPropertyValue("--i"))).toEqual(["0", "1", "2"]);
    expect(words.every((w) => w.parentElement?.classList.contains("rise-mask"))).toBe(true);
  });
});

describe("slideDirection", () => {
  it.each([
    ["/", "/work", "nav-forward"],
    ["/work", "/work/placeholder-design", "nav-forward"],
    ["/about", "/work", "nav-back"],
    ["/work/placeholder-design", "/work", "nav-back"],
    ["/contact", "/", "nav-back"],
    ["/experience", "/contact", "nav-forward"],
    ["/missing", "/about", "nav-forward"],
  ])("%s → %s slides %s", (from, to, dir) => {
    expect(slideDirection(from, to)).toBe(dir);
  });
});
