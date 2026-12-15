"use client";

import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import { useLayoutEffect, useRef } from "react";

gsap.registerPlugin(SplitText);

/** Blocks that rise. The innermost ones are used, so a list row rises as its parts. */
const BLOCKS = "p, h2, h3, dt, dd, li, img, blockquote, figcaption, [role='img'], [data-rise]";
/** Of those, the ones made of running text rise line by line. Everything else rises whole. */
const TEXT = new Set(["P", "H2", "H3", "DT", "DD", "BLOCKQUOTE", "FIGCAPTION"]);
const STEP = 0.06; // seconds between one line or block and the next
const MAX_STEPS = 16; // long pages don't keep the visitor waiting

function targets(root: HTMLElement): HTMLElement[] {
  const inHeading = (el: Element) => el.closest("h1") !== null;
  const blocks = [...root.querySelectorAll<HTMLElement>(BLOCKS)].filter(
    (el) =>
      !inHeading(el) &&
      !el.parentElement?.closest("[data-rise]") &&
      (el.matches("[data-rise]") || !el.querySelector(BLOCKS)),
  );
  // Links that stand on their own, like "View all →" or "Download resume".
  const links = [...root.querySelectorAll<HTMLElement>("a")].filter(
    (el) => !inHeading(el) && !el.closest(BLOCKS) && !el.querySelector(BLOCKS),
  );
  const all = [...blocks, ...links];
  // Document order, and only what is on screen on arrival.
  return all
    .sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1))
    .filter((el) => el.getBoundingClientRect().top < window.innerHeight);
}

/**
 * Wraps a page so everything on screen rises in when you arrive, just after the
 * heading: running text line by line, rows and images as blocks. Waits for the
 * first-visit loader to lift. Does nothing for visitors who prefer reduced motion.
 */
export function PageRise({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  // Before paint, so content never shows and then jumps back to rise.
  useLayoutEffect(() => {
    const root = ref.current;
    const html = document.documentElement;
    const reveal = () => html.classList.remove("rise-pending");
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      reveal();
      return;
    }

    const splits: SplitText[] = [];
    const blocks: HTMLElement[] = [];
    const tl = gsap.timeline({
      paused: true,
      delay: 0.25,
      onComplete: () => {
        // Hand the text back as it was, so it re-wraps normally on resize.
        splits.forEach((s) => s.revert());
        gsap.set(blocks, { clearProps: "transform,clipPath" });
      },
    });
    let step = 0;
    const at = () => Math.min(step++, MAX_STEPS) * STEP;

    for (const el of targets(root)) {
      if (TEXT.has(el.tagName) && el.dataset.rise !== "block") {
        const split = SplitText.create(el, { type: "lines", mask: "lines", linesClass: "rise-line" });
        splits.push(split);
        for (const line of split.lines) {
          tl.from(line, { yPercent: 110, duration: 0.9, ease: "expo.out" }, at());
        }
      } else {
        blocks.push(el);
        tl.from(el, { y: 32, clipPath: "inset(0% 0% 100% 0%)", duration: 0.9, ease: "expo.out" }, at());
      }
    }
    reveal();

    let observer: MutationObserver | undefined;
    if (html.dataset.intro === "play") {
      // Start as the loader lifts.
      observer = new MutationObserver(() => {
        if (html.dataset.intro !== "play") {
          observer?.disconnect();
          tl.play();
        }
      });
      observer.observe(html, { attributes: true, attributeFilter: ["data-intro"] });
    } else {
      tl.play();
    }

    return () => {
      observer?.disconnect();
      tl.kill();
      splits.forEach((s) => s.revert());
      gsap.set(blocks, { clearProps: "transform,clipPath" });
    };
  }, []);

  return <div ref={ref}>{children}</div>;
}
