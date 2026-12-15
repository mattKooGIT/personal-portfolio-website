import type { Metadata } from "next";
import { Container } from "@/components/container";
import { SectionLabel } from "@/components/section-label";
import { site } from "@/content/site";
import { PageSlide } from "@/components/page-slide";
import { RiseWords } from "@/components/rise-words";

export const metadata: Metadata = {
  title: "Experience",
  description: `Experience, skills and education of ${site.name}.`,
};

export default function ExperiencePage() {
  return (
    <PageSlide>
      <Container className="pt-20 md:pt-32">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <RiseWords
            as="h1"
            text="Experience"
            className="text-5xl md:text-6xl"
          />
          <a href={site.resumeHref}>Download resume</a>
        </div>

        <section aria-labelledby="work-history" className="mt-16">
          <SectionLabel id="work-history">Work</SectionLabel>
          <ol className="border-t border-line">
            {site.jobs.map((job) => (
              <li
                key={`${job.company}-${job.start}`}
                className="grid gap-1 border-b border-line py-6 md:grid-cols-[12rem_1fr] md:gap-8"
              >
                <p className="text-[15px] tabular-nums text-muted">
                  {job.start} – {job.end}
                </p>
                <div>
                  <h3 className="text-lg">
                    {job.role}, {job.company}
                  </h3>
                  <p className="mt-1 text-muted">{job.summary}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="skills" className="mt-20">
          <SectionLabel id="skills">Skills</SectionLabel>
          <div className="grid gap-10 md:grid-cols-3">
            {site.skills.map((group) => (
              <div key={group.label}>
                <h3 className="text-lg">{group.label}</h3>
                <ul className="mt-3 space-y-1 text-muted">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="education" className="mt-20">
          <SectionLabel id="education">Education</SectionLabel>
          <ul className="border-t border-line">
            {site.education.map((entry) => (
              <li
                key={entry.school}
                className="grid gap-1 border-b border-line py-6 md:grid-cols-[12rem_1fr] md:gap-8"
              >
                <p className="text-[15px] tabular-nums text-muted">
                  {entry.years}
                </p>
                <div>
                  <h3 className="text-lg">{entry.school}</h3>
                  <p className="mt-1 text-muted">{entry.credential}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </Container>
    </PageSlide>
  );
}
