"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { CaseStudy } from "@/lib/work";
import { Container } from "./container";
import { SlideLink } from "./slide-link";

gsap.registerPlugin(ScrollTrigger);

export type CarouselItem = Pick<CaseStudy, "slug" | "title" | "summary" | "discipline" | "video" | "poster">;

const two = (n: number) => String(n).padStart(2, "0");

/** A silent looping product video that only plays while it is on screen. */
function CarouselVideo({ src, poster }: { src: string; poster?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) void video.play().catch(() => {});
      else video.pause();
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);
  return <video ref={ref} src={src} poster={poster} muted loop playsInline preload="metadata" aria-hidden="true" />;
}

/**
 * Home page "Selected work". On desktop the section pins while you scroll and the
 * projects slide sideways; the one in focus stays bright. On phones (and for
 * reduced motion) it is a row you swipe through.
 */
export function WorkCarousel({ items }: { items: CarouselItem[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState(0);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      const section = sectionRef.current;
      const track = trackRef.current;
      if (!section || !track) return;
      section.classList.add("is-pinned");
      const cards = gsap.utils.toArray<HTMLElement>(".carousel-card", track);
      const distance = () => Math.max(0, track.scrollWidth - track.clientWidth);
      let shown = 0;
      gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        // Runs as the track actually moves (it glides behind the scroll), so the
        // counter and highlight always match what is on screen.
        onUpdate() {
          if (barRef.current) barRef.current.style.transform = `scaleX(${this.progress()})`;
          const anchor = window.innerWidth * 0.15;
          let best = 0;
          let bestDistance = Infinity;
          cards.forEach((card, i) => {
            const d = Math.abs(card.getBoundingClientRect().left - anchor);
            if (d < bestDistance) [best, bestDistance] = [i, d];
          });
          if (best !== shown) setCurrent((shown = best));
        },
        scrollTrigger: {
          trigger: section,
          pin: true,
          start: "top top",
          end: () => `+=${distance()}`,
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });
      return () => section.classList.remove("is-pinned");
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={sectionRef} aria-labelledby="selected-work" className="carousel">
      <Container className="flex items-baseline justify-between">
        <h2 id="selected-work" className="mb-6 text-[15px] font-normal tracking-normal text-muted">
          Selected work
        </h2>
        <p className="carousel-count text-[15px] tabular-nums text-muted" aria-hidden="true">
          {two(current + 1)} / {two(items.length)}
        </p>
      </Container>

      <div ref={trackRef} className="carousel-track">
        <ol className="carousel-list">
          {items.map((study, i) => (
            <li key={study.slug} className="carousel-card" data-dim={i !== current || undefined}>
              <SlideLink href={`/work/${study.slug}`} className="carousel-link no-underline">
                <div data-rise className="carousel-media">
                  {study.video ? (
                    <CarouselVideo src={study.video} poster={study.poster} />
                  ) : (
                    <div className="carousel-placeholder">
                      <span>[Product video]</span>
                    </div>
                  )}
                </div>
                <div className="mt-5 grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-x-3 gap-y-1">
                  <span className="text-[15px] tabular-nums text-muted">{two(i + 1)}</span>
                  <h3 className="text-lg font-medium">{study.title}</h3>
                  <span className="text-[15px] text-muted">{study.discipline}</span>
                  <p className="col-start-2 col-end-4 text-muted">{study.summary}</p>
                </div>
              </SlideLink>
            </li>
          ))}
        </ol>
        <div className="carousel-end">
          <SlideLink href="/work" className="arrow-link text-3xl font-medium tracking-tight md:text-4xl">
            <span className="nav-underline">All work</span>
            <span aria-hidden="true" className="arrow">
              →
            </span>
          </SlideLink>
        </div>
      </div>

      <Container>
        <div className="carousel-bar">
          <i ref={barRef} />
        </div>
      </Container>
    </section>
  );
}
