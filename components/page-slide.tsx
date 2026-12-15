import { ViewTransition } from "react";

const slide = {
  "nav-forward": "nav-forward",
  "nav-back": "nav-back",
  default: "none",
};

/**
 * Wraps a page's content so it slides out and in on navigation.
 * Goes in each page, not the layout: layouts persist, so they never enter or exit.
 */
export function PageSlide({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter={slide} exit={slide} default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
