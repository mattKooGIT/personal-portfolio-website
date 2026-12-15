"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

/**
 * Lenis smooth scrolling for the whole site: the wheel and trackpad glide
 * instead of stepping. Touch scrolling stays native. Off for reduced motion.
 * Runs on GSAP's clock so scroll-driven animations (the work carousel) stay in step.
 *
 * A new page always opens at the top: a glide still in progress when a link is
 * clicked is cancelled. Browser back and forward keep their own positions.
 */
export function SmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null);
  const poppedRef = useRef(false);
  const pathname = usePathname();
  const lastPath = useRef(pathname);

  useEffect(() => {
    const onPop = () => void (poppedRef.current = true);
    window.addEventListener("popstate", onPop);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return () => window.removeEventListener("popstate", onPop);
    }
    const lenis = new Lenis({ anchors: true });
    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      window.removeEventListener("popstate", onPop);
      gsap.ticker.remove(tick);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (pathname === lastPath.current) return;
    lastPath.current = pathname;
    if (poppedRef.current) {
      poppedRef.current = false;
      return;
    }
    lenisRef.current?.scrollTo(0, { immediate: true, force: true });
  }, [pathname]);

  return null;
}
