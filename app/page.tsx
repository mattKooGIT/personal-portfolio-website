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

export default function Home() {
  const featured = getFeatured();

  return (
    <PageSlide>
      <>
        <Container className="pb-24 pt-20 md:pb-32 md:pt-32">
          <RiseWords
            as="h1"
            text={site.name}
            className="text-5xl md:text-7xl"
          />
          <p data-rise="block" className="mt-4 text-2xl text-muted md:text-3xl">
            {site.titleLead}{" "}
            <RotatingWord
              words={site.roles}
              className="font-serif text-[1.12em] italic leading-none text-fg"
            />
          </p>
          <p className="mt-10 max-w-reading text-lg text-muted">
            <Emphasis text={site.intro} />
          </p>
          <a
            href="#contact"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-fg px-5 py-2.5 text-[15px] font-medium text-bg no-underline transition-opacity hover:opacity-80"
          >
            Let&apos;s talk <span aria-hidden="true">↓</span>
          </a>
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
          <section aria-labelledby="home-about">
            <SectionLabel id="home-about">About</SectionLabel>
            <p>{site.aboutTeaser}</p>
            <SlideLink href="/about" className="arrow-link mt-4">
              <span className="nav-underline">About me</span>
              <span aria-hidden="true" className="arrow">
                →
              </span>
            </SlideLink>
          </section>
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
