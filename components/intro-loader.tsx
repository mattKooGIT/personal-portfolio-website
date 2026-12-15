"use client";

import { gsap } from "gsap";
import { useEffect, useRef } from "react";
import { INTRO_KEY } from "@/lib/intro";
import { randomTokenCount } from "@/lib/tokens";

const COUNT = 1.6; // seconds the number takes to count up

/**
 * First-visit loader: a random, high token count rolls up from zero, then the screen
 * slides up and the page rises in. Plays once per visit; click to skip.
 * Hidden by CSS unless the start-up script marked the page with data-intro.
 */
export function IntroLoader() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const el = ref.current;
    if (!el || root.dataset.intro !== "play") return;

    const count = el.querySelector<HTMLElement>("[data-intro-count]")!;
    const label = el.querySelector<HTMLElement>("[data-intro-label]")!;
    const target = randomTokenCount();
    const n = { v: 0 };
    const finish = () => {
      delete root.dataset.intro;
      try {
        sessionStorage.setItem(INTRO_KEY, "1");
      } catch {}
    };

    const tl = gsap.timeline({ onComplete: finish });
    tl.fromTo(
      [count, label],
      { yPercent: 40, autoAlpha: 0 },
      { yPercent: 0, autoAlpha: 1, duration: 0.5, ease: "expo.out", stagger: 0.08 },
      0,
    )
      .to(
        n,
        {
          v: target,
          duration: COUNT,
          ease: "power3.out",
          onUpdate: () => void (count.textContent = Math.round(n.v).toLocaleString("en-US")),
        },
        0.1,
      )
      .addLabel("exit", "+=0.35")
      // Release the page as the screen starts to lift, so it lands as it clears.
      .call(() => void (root.dataset.intro = "leaving"), undefined, "exit+=0.3")
      .to(el, { yPercent: -100, duration: 0.85, ease: "expo.inOut" }, "exit");

    const skip = () => tl.progress(1);
    el.addEventListener("click", skip);
    return () => {
      el.removeEventListener("click", skip);
      tl.kill();
    };
  }, []);

  return (
    <div ref={ref} className="intro" aria-hidden="true" title="Click to skip">
      <div className="intro-stat">
        <span data-intro-count className="intro-count">
          0
        </span>
        <span data-intro-label className="intro-label font-serif italic">
          How many tokens I&apos;ve used so far.
        </span>
      </div>
    </div>
  );
}
