import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/container";
import { RotatingWord } from "@/components/rotating-word";
import { SectionLabel } from "@/components/section-label";
import { WorkList } from "@/components/work-list";
import { site } from "@/content/site";
import { getFeatured } from "@/lib/work";
import { SlideLink } from "@/components/slide-link";
import { PageSlide } from "@/components/page-slide";
import { RiseWords } from "@/components/rise-words";
import { Emphasis } from "@/components/emphasis";

export const metadata: Metadata = { title: site.homeTabTitle };

export default function Home() {
  const featured = getFeatured();

  return (
    <PageSlide>
      <>
        <Container className="grid items-center gap-12 pb-24 pt-20 md:grid-cols-[1fr_minmax(0,340px)] md:gap-16 md:pb-32 md:pt-32">
          <div>
            <RiseWords
              as="h1"
              text={site.name}
              className="text-5xl md:text-7xl"
            />
            <p
              data-rise="block"
              className="mt-4 text-2xl text-muted md:text-3xl"
            >
              {site.titleLead}{" "}
              <RotatingWord
                words={site.roles}
                className="font-serif text-[1.12em] italic leading-none text-fg"
              />
            </p>
            <p className="mt-10 max-w-reading text-lg text-muted">
              <Emphasis text={site.intro} />
            </p>
            <a href="#contact" className="arrow-link mt-8">
              <span className="nav-underline">Connect with me</span>
              <span aria-hidden="true" className="arrow arrow-down">
                ↓
              </span>
            </a>
          </div>
          <div data-rise="block" className="w-full max-w-[340px]">
            <Image
              src={site.portrait.src}
              alt={site.portrait.alt}
              width={960}
              height={1200}
              priority
              quality={90}
              sizes="(min-width: 768px) 340px, 100vw"
              className="aspect-[4/5] w-full rounded-2xl object-cover"
            />
          </div>
        </Container>

        <Container>
          <section aria-labelledby="selected-work">
            <div className="flex items-baseline justify-between">
              <SectionLabel id="selected-work">Selected work</SectionLabel>
              <SlideLink href="/work" className="arrow-link text-[15px]">
                <span className="nav-underline">View all</span>
                <span aria-hidden="true" className="arrow">
                  →
                </span>
              </SlideLink>
            </div>
            <WorkList items={featured} />
          </section>
        </Container>

        <Container className="mt-24 grid gap-16 md:grid-cols-2">
          <div className="space-y-16">
            <section aria-labelledby="home-awards">
              <SectionLabel id="home-awards">Awards</SectionLabel>
              <div className="border-t border-line">
                {site.awards.map((award) => {
                  const heading = (
                    <span>
                      <span className="block">{award.title}</span>
                      <span className="block text-[15px] text-muted">
                        {award.date
                          ? `${award.org} · ${award.date}`
                          : award.org}
                      </span>
                    </span>
                  );
                  return award.details ? (
                    <details
                      key={award.title}
                      className="award border-b border-line"
                    >
                      <summary className="flex cursor-pointer items-start justify-between gap-6 py-4">
                        {heading}
                        <span
                          aria-hidden="true"
                          className="award-toggle text-muted"
                        >
                          +
                        </span>
                      </summary>
                      <ul className="list-disc space-y-2 pb-5 pl-5 text-[15px] text-muted">
                        {award.details.map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>
                    </details>
                  ) : (
                    <div
                      key={award.title}
                      className="border-b border-line py-4"
                    >
                      {heading}
                    </div>
                  );
                })}
              </div>
            </section>
            <section aria-labelledby="home-education">
              <SectionLabel id="home-education">Education</SectionLabel>
              <ul className="border-t border-line">
                {site.education.map((entry) => (
                  <li key={entry.school} className="border-b border-line py-4">
                    <span className="block">{entry.credential}</span>
                    <span className="block text-[15px] text-muted">
                      {entry.school} · {entry.years}
                    </span>
                    {entry.honours && (
                      <ul className="mt-3 list-disc space-y-1 pl-5 text-[15px] text-muted">
                        {entry.honours.map((honour) => (
                          <li key={honour}>{honour}</li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          </div>
          <section aria-labelledby="home-experience">
            <SectionLabel id="home-experience">Experience</SectionLabel>
            <p>{site.currently}</p>
            <SlideLink href="/experience" className="arrow-link mt-4">
              <span className="nav-underline">Experience</span>
              <span aria-hidden="true" className="arrow">
                →
              </span>
            </SlideLink>
          </section>
        </Container>
      </>
    </PageSlide>
  );
}
