import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ThemeToggle } from "@/components/theme-toggle";
import { THEME_KEY, themeInitScript } from "@/lib/theme";

function mockSystemDark(dark: boolean) {
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches: dark && query.includes("dark"),
    media: query,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }));
}

const html = () => document.documentElement;

beforeEach(() => {
  localStorage.clear();
  delete html().dataset.theme;
  mockSystemDark(false);
});

describe("theme start-up script", () => {
  it("follows the device setting on a first visit", () => {
    mockSystemDark(true);
    new Function(themeInitScript)();
    expect(html().dataset.theme).toBe("dark");
  });

  it("uses the visitor's saved choice over the device setting", () => {
    mockSystemDark(true);
    localStorage.setItem(THEME_KEY, "light");
    new Function(themeInitScript)();
    expect(html().dataset.theme).toBe("light");
  });
});

describe("ThemeToggle", () => {
  afterEach(() => vi.useRealTimers());

  it("is a switch that is off in light mode", () => {
    html().dataset.theme = "light";
    render(<ThemeToggle />);
    expect(screen.getByRole("switch", { name: "Dark mode" })).toHaveAttribute("aria-checked", "false");
  });

  it("shows as on when the page is already dark", () => {
    html().dataset.theme = "dark";
    render(<ThemeToggle />);
    expect(screen.getByRole("switch")).toHaveAttribute("aria-checked", "true");
  });

  it("switches the page to dark and remembers it", () => {
    html().dataset.theme = "light";
    render(<ThemeToggle />);
    fireEvent.click(screen.getByRole("switch"));
    expect(html().dataset.theme).toBe("dark");
    expect(localStorage.getItem(THEME_KEY)).toBe("dark");
    expect(screen.getByRole("switch")).toHaveAttribute("aria-checked", "true");
  });

  it("swells the knob into glass while pressed, then settles", () => {
    vi.useFakeTimers();
    html().dataset.theme = "light";
    render(<ThemeToggle />);
    const toggle = screen.getByRole("switch");
    fireEvent.pointerDown(toggle);
    expect(toggle).toHaveAttribute("data-pressed", "true");
    fireEvent.pointerUp(toggle);
    act(() => vi.advanceTimersByTime(400));
    expect(toggle).not.toHaveAttribute("data-pressed");
  });
});
