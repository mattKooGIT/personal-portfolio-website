import Link from "next/link";
import { Container } from "@/components/container";
import { RotatingWord } from "@/components/rotating-word";
import { SectionLabel } from "@/components/section-label";
import { WorkList } from "@/components/work-list";
import { site } from "@/content/site";
import { getFeatured } from "@/lib/work";

export default function Home() {
  const featured = getFeatured();
  const linkedIn = site.links.find((link) => link.label === "LinkedIn");

  return (
    <>
      <Container className="pb-24 pt-20 md:pb-32 md:pt-32">
        <h1 className="text-5xl md:text-7xl">{site.name}</h1>
        <p className="mt-4 text-2xl text-muted md:text-3xl">
          {site.titleLead}{" "}
          <RotatingWord
            words={site.roles}
            className="font-serif text-[1.12em] italic leading-none text-fg"
          />
        </p>
        <p className="mt-10 max-w-reading text-lg">{site.intro}</p>
      </Container>

      <Container>
        <section aria-labelledby="selected-work">
          <div className="flex items-baseline justify-between">
            <SectionLabel id="selected-work">Selected work</SectionLabel>
            <Link href="/work" className="text-[15px]">
              View all →
            </Link>
          </div>
          <WorkList items={featured} />
        </section>
      </Container>

      <Container className="mt-24 grid gap-16 md:grid-cols-3">
        <section aria-labelledby="home-about">
          <SectionLabel id="home-about">About</SectionLabel>
          <p>{site.aboutTeaser}</p>
          <Link href="/about" className="mt-4 inline-block">
            About me →
          </Link>
        </section>
        <section aria-labelledby="home-experience">
          <SectionLabel id="home-experience">Experience</SectionLabel>
          <p>{site.currently}</p>
          <Link href="/experience" className="mt-4 inline-block">
            Experience →
          </Link>
        </section>
        <section aria-labelledby="home-contact">
          <SectionLabel id="home-contact">Let&apos;s talk</SectionLabel>
          <ul className="space-y-1">
            <li>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
            {linkedIn && (
              <li>
                <a href={linkedIn.href}>LinkedIn</a>
              </li>
            )}
            <li>
              <a href={site.resumeHref}>Resume</a>
            </li>
          </ul>
        </section>
      </Container>
    </>
  );
}
