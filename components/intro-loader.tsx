"use client";

import { gsap } from "gsap";
import { useEffect, useRef } from "react";
import { site } from "@/content/site";
import { INTRO_KEY } from "@/lib/intro";

const FLICKER = 0.2; // seconds each role is on screen

/**
 * First-visit loader: the roles flicker by in italic, land on the name, then the
 * screen slides up and the page's headings rise in. Plays once per visit; click to skip.
 * Hidden by CSS unless the start-up script marked the page with data-intro.
 */
export function IntroLoader() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const el = ref.current;
    if (!el || root.dataset.intro !== "play") return;

    const words = gsap.utils.toArray<HTMLElement>("[data-intro-word]", el);
    const name = words[words.length - 1];
    const finish = () => {
      delete root.dataset.intro;
      try {
        sessionStorage.setItem(INTRO_KEY, "1");
      } catch {}
    };

    const tl = gsap.timeline({ onComplete: finish });
    words.forEach((word, i) => {
      tl.set(words, { autoAlpha: 0 }, i * FLICKER).set(
        word,
        { autoAlpha: 1 },
        i * FLICKER,
      );
    });
    tl.fromTo(
      name,
      { scale: 0.92 },
      { scale: 1, duration: 0.6, ease: "expo.out" },
      (words.length - 1) * FLICKER,
    )
      .addLabel("exit", "+=0.15")
      // Release the headings as the screen starts to lift, so they land as it clears.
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
      {site.loaderRoles.map((role) => (
        <span
          key={role}
          data-intro-word
          className="intro-word font-serif italic"
        >
          {role}
        </span>
      ))}
      <span data-intro-word className="intro-word intro-name">
        {site.name}
      </span>
    </div>
  );
}
