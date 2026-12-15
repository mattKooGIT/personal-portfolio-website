import { act, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { RotatingWord } from "@/components/rotating-word";

const WORDS = ["Strategist", "Designer"];

function mockReducedMotion(reduce: boolean) {
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches: reduce && query.includes("reduce"),
    media: query,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }));
}

const visible = () => screen.getByTestId("rotating-current").textContent;

describe("RotatingWord", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it("gives screen readers every word, not the moving one", () => {
    mockReducedMotion(false);
    render(<RotatingWord words={WORDS} />);
    expect(screen.getByText("Strategist and Designer")).toHaveClass("sr-only");
  });

  it("starts on the first word and moves to the next after the interval", () => {
    mockReducedMotion(false);
    render(<RotatingWord words={WORDS} interval={2600} />);
    expect(visible()).toBe("Strategist");
    act(() => vi.advanceTimersByTime(2600));
    expect(visible()).toBe("Designer");
    act(() => vi.advanceTimersByTime(2600));
    expect(visible()).toBe("Strategist");
  });

  it("does not move when the visitor prefers reduced motion", () => {
    mockReducedMotion(true);
    render(<RotatingWord words={WORDS} interval={2600} />);
    act(() => vi.advanceTimersByTime(10000));
    expect(visible()).toBe("Strategist and Designer");
  });
});
