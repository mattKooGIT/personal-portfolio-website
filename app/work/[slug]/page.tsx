import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { Container } from "@/components/container";
import { mdxComponents } from "@/components/mdx";
import { getAdjacent, getAllCaseStudies, getCaseStudy } from "@/lib/work";
import { SlideLink } from "@/components/slide-link";
import { PageSlide } from "@/components/page-slide";
import { RiseWords } from "@/components/rise-words";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getAllCaseStudies().map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const study = getCaseStudy((await params).slug);
  if (!study) return {};
  return { title: study.title, description: study.summary };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();
  const { prev, next } = getAdjacent(slug);

  const facts = [
    ["Role", study.role],
    ["Discipline", study.discipline],
    ["Context", study.context],
    ["Year", study.year],
    ["Team", study.team],
  ];
  const quick = [
    ["Why it mattered", study.quick.whyItMattered],
    ["What I did", study.quick.whatIDid],
    ["The call I made", study.quick.theCall],
    ["What changed", study.quick.whatChanged],
  ];

  return (
    <PageSlide>
      <article>
        <Container className="pt-20 md:pt-32">
          <p className="text-[15px] text-muted">Case study</p>
          <RiseWords
            as="h1"
            text={study.title}
            className="mt-3 text-5xl md:text-7xl"
          />
          <p className="mt-6 max-w-reading text-xl text-muted">
            {study.summary}
          </p>

          {study.cover && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={study.cover}
              alt={`Cover image for ${study.title}`}
              className="mt-16 w-full border border-line"
            />
          )}

          <dl className="mt-16 grid grid-cols-2 gap-6 border-y border-line py-8 md:grid-cols-5">
            {facts.map(([label, value]) => (
              <div key={label}>
                <dt className="text-[15px] text-muted">{label}</dt>
                <dd className="mt-1">{value}</dd>
              </div>
            ))}
          </dl>

          <dl className="mt-16 grid gap-10 md:grid-cols-2">
            {quick.map(([label, value]) => (
              <div key={label}>
                <dt className="text-[15px] text-muted">{label}</dt>
                <dd className="mt-2 text-lg">{value}</dd>
              </div>
            ))}
          </dl>
        </Container>

        <Container width="reading" className="mt-8">
          <MDXRemote source={study.body} components={mdxComponents} />

          {study.repo && (
            <p className="mt-16">
              <a href={study.repo}>View on GitHub →</a>
            </p>
          )}
        </Container>

        <Container className="mt-24">
          <nav
            aria-label="More case studies"
            className="flex justify-between gap-6 border-t border-line pt-8"
          >
            {prev ? (
              <SlideLink
                href={`/work/${prev.slug}`}
                direction="nav-back"
                className="no-underline"
              >
                <span className="block text-[15px] text-muted">Previous</span>
                <span className="underline decoration-line underline-offset-4">
                  {prev.title}
                </span>
              </SlideLink>
            ) : (
              <span />
            )}
            {next && (
              <SlideLink
                href={`/work/${next.slug}`}
                direction="nav-forward"
                className="text-right no-underline"
              >
                <span className="block text-[15px] text-muted">Next</span>
                <span className="underline decoration-line underline-offset-4">
                  {next.title}
                </span>
              </SlideLink>
            )}
          </nav>
        </Container>
      </article>
    </PageSlide>
  );
}
