import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { IntroLoader } from "@/components/intro-loader";
import { PageRise } from "@/components/page-rise";
import { RiseWords } from "@/components/rise-words";
import { site } from "@/content/site";
import { INTRO_KEY, introInitScript } from "@/lib/intro";
import { slideDirection } from "@/lib/slide";
import { randomTokenCount, TOKEN_RANGE } from "@/lib/tokens";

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
  it("counts tokens used, with no name or logo", () => {
    const { container } = render(<IntroLoader />);
    const overlay = container.firstElementChild as HTMLElement;
    expect(overlay).toHaveAttribute("aria-hidden", "true");
    expect(overlay).toHaveTextContent("How many tokens I've used so far.");
    expect(overlay.querySelector("[data-intro-count]")).not.toBeNull();
    expect(overlay).not.toHaveTextContent(site.name);
  });
});

describe("randomTokenCount", () => {
  it("is always a whole number in the billions", () => {
    expect(randomTokenCount(() => 0)).toBe(TOKEN_RANGE[0]);
    expect(randomTokenCount(() => 0.999999)).toBeLessThan(TOKEN_RANGE[1]);
    for (let i = 0; i < 50; i++) {
      const n = randomTokenCount();
      expect(Number.isInteger(n)).toBe(true);
      expect(n).toBeGreaterThanOrEqual(1_000_000_000);
    }
  });

  it("gives a different number on different loads", () => {
    const seen = new Set(Array.from({ length: 20 }, () => randomTokenCount()));
    expect(seen.size).toBeGreaterThan(1);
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
    ["/experience", "/work", "nav-back"],
    ["/work/placeholder-design", "/work", "nav-back"],
    ["/experience", "/", "nav-back"],
    ["/work/placeholder-design", "/experience", "nav-forward"],
    ["/missing", "/experience", "nav-forward"],
  ])("%s → %s slides %s", (from, to, dir) => {
    expect(slideDirection(from, to)).toBe(dir);
  });
});

describe("page content rise", () => {
  beforeEach(() => {
    sessionStorage.clear();
    delete html().dataset.intro;
    html().classList.remove("rise-pending");
    mockReducedMotion(false);
  });

  it("start-up script hides page content until the rise takes over", () => {
    sessionStorage.setItem(INTRO_KEY, "1");
    new Function(introInitScript)();
    expect(html().classList.contains("rise-pending")).toBe(true);
  });

  it("start-up script leaves content alone for reduced motion", () => {
    mockReducedMotion(true);
    new Function(introInitScript)();
    expect(html().classList.contains("rise-pending")).toBe(false);
  });

  it("splits text into rising lines, rises other blocks whole, and reveals the page", () => {
    html().classList.add("rise-pending");
    const { container } = render(
      <PageRise>
        <p>First paragraph of text</p>
        <p data-rise="block">
          Title <span>with a live word</span>
        </p>
        <ul>
          <li>
            <a href="/x">
              <span>Row</span> <span>cells</span>
            </a>
          </li>
        </ul>
      </PageRise>,
    );
    const [plain, block] = [...container.querySelectorAll("p")];
    expect(plain.querySelector(".rise-line")).not.toBeNull();
    expect(block.querySelector(".rise-line")).toBeNull();
    expect(container.querySelector("li .rise-line")).toBeNull();
    expect(html().classList.contains("rise-pending")).toBe(false);
  });

  it("does nothing to the content for reduced motion, but still reveals it", () => {
    mockReducedMotion(true);
    html().classList.add("rise-pending");
    const { container } = render(
      <PageRise>
        <p>Text</p>
      </PageRise>,
    );
    expect(container.querySelector(".rise-line")).toBeNull();
    expect(html().classList.contains("rise-pending")).toBe(false);
  });
});
