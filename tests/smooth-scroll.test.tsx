import { render } from "@testing-library/react";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { SmoothScroll } from "@/components/smooth-scroll";

function mockReducedMotion(reduce: boolean) {
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches: reduce && query.includes("reduce"),
    media: query,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }));
}

beforeAll(() => {
  // jsdom has no ResizeObserver; Lenis uses one to track page height.
  globalThis.ResizeObserver ??= class {
    observe() {}
    unobserve() {}
    disconnect() {}
  } as unknown as typeof ResizeObserver;
});

const html = () => document.documentElement;

describe("SmoothScroll", () => {
  afterEach(() => html().classList.remove("lenis"));

  it("turns on Lenis smooth scrolling, and off again when the page goes away", () => {
    mockReducedMotion(false);
    const { unmount } = render(<SmoothScroll />);
    expect(html().classList.contains("lenis")).toBe(true);
    unmount();
    expect(html().classList.contains("lenis")).toBe(false);
  });

  it("leaves normal scrolling alone for visitors who prefer reduced motion", () => {
    mockReducedMotion(true);
    render(<SmoothScroll />);
    expect(html().classList.contains("lenis")).toBe(false);
  });
});
