import type { Metadata } from "next";
import { Container } from "@/components/container";
import { SectionLabel } from "@/components/section-label";
import { site } from "@/content/site";
import { PageSlide } from "@/components/page-slide";
import { RiseWords } from "@/components/rise-words";

export const metadata: Metadata = {
  title: "About",
  description: `About ${site.name}, ${site.title}.`,
};

export default function AboutPage() {
  return (
    <PageSlide>
      <Container width="reading" className="pt-20 md:pt-32">
        <RiseWords as="h1" text="About" className="text-5xl md:text-6xl" />

        <div
          role="img"
          aria-label="[Portrait]"
          className="mt-12 flex aspect-[4/5] w-full max-w-sm items-center justify-center border border-line text-muted"
        >
          [Portrait]
        </div>

        <section aria-labelledby="story" className="mt-16">
          <SectionLabel id="story">My story</SectionLabel>
          <p>
            [Where you started, what pulled you toward product design and
            strategy, and where you are now.]
          </p>
        </section>

        <section aria-labelledby="care" className="mt-16">
          <SectionLabel id="care">What I care about</SectionLabel>
          <p>
            [The kind of problems you like, and how you like to work with a
            team.]
          </p>
        </section>

        <section aria-labelledby="interests" className="mt-16">
          <SectionLabel id="interests">Outside of work</SectionLabel>
          <p>[Hobbies, side projects, the things that make this site yours.]</p>
        </section>
      </Container>
    </PageSlide>
  );
}
