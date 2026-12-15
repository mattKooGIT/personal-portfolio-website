import type { Metadata } from "next";
import { Container } from "@/components/container";
import { site } from "@/content/site";
import { PageSlide } from "@/components/page-slide";
import { RiseWords } from "@/components/rise-words";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${site.name}.`,
};

export default function ContactPage() {
  return (
    <PageSlide>
      <Container width="reading" className="pt-20 md:pt-32">
        <RiseWords as="h1" text="Contact" className="text-5xl md:text-6xl" />
        <p className="mt-6 text-lg text-muted">
          [One line inviting people to reach out, and what you&apos;re open to.]
        </p>
        <ul className="mt-12 space-y-3 text-2xl">
          <li>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </li>
          {site.links.map((link) => (
            <li key={link.href}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
          <li>
            <a href={site.resumeHref}>Resume</a>
          </li>
        </ul>
      </Container>
    </PageSlide>
  );
}
