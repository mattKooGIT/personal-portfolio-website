import { render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { WorkCarousel, type CarouselItem } from "@/components/work-carousel";

vi.mock("next/navigation", () => ({ usePathname: () => "/" }));

const items: CarouselItem[] = [
  { slug: "a", title: "Case A", summary: "Outcome A", discipline: "Strategy" },
  { slug: "b", title: "Case B", summary: "Outcome B", discipline: "Design", video: "/work/b.mp4", poster: "/work/b.jpg" },
];

beforeEach(() => {
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches: false,
    media: query,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
  }));
  globalThis.IntersectionObserver ??= class {
    observe() {}
    unobserve() {}
    disconnect() {}
  } as unknown as typeof IntersectionObserver;
});

describe("WorkCarousel", () => {
  it("shows each featured project as a card linking to its case study", () => {
    render(<WorkCarousel items={items} />);
    const cards = screen.getAllByRole("listitem");
    expect(cards).toHaveLength(2);
    expect(within(cards[0]).getByRole("link")).toHaveAttribute("href", "/work/a");
    expect(within(cards[1]).getByRole("link")).toHaveAttribute("href", "/work/b");
    expect(within(cards[1]).getByText("Outcome B")).toBeInTheDocument();
  });

  it("plays a silent looping video when a project has one, with its poster", () => {
    const { container } = render(<WorkCarousel items={items} />);
    const video = container.querySelector("video");
    expect(video).toHaveAttribute("src", "/work/b.mp4");
    expect(video).toHaveAttribute("poster", "/work/b.jpg");
    expect(video?.muted).toBe(true);
    expect(video).toHaveAttribute("loop");
    expect(video).toHaveAttribute("playsinline");
    expect(container.querySelectorAll("video")).toHaveLength(1);
  });

  it("shows a placeholder box until a project has a video", () => {
    render(<WorkCarousel items={items} />);
    expect(screen.getByText("[Product video]")).toBeInTheDocument();
  });

  it("counts through the projects and ends on a link to all work", () => {
    render(<WorkCarousel items={items} />);
    expect(screen.getByText("01 / 02")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /All work/ })).toHaveAttribute("href", "/work");
  });
});
