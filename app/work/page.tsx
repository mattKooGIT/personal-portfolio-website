import type { Metadata } from "next";
import { Container } from "@/components/container";
import { WorkList } from "@/components/work-list";
import { getAllCaseStudies } from "@/lib/work";
import { PageSlide } from "@/components/page-slide";
import { RiseWords } from "@/components/rise-words";

export const metadata: Metadata = {
  title: "Work",
  description: "Selected case studies.",
};

export default function WorkPage() {
  return (
    <PageSlide>
      <Container className="pt-20 md:pt-32">
        <RiseWords as="h1" text="Work" className="mb-16 text-5xl md:text-6xl" />
        <WorkList items={getAllCaseStudies()} />
      </Container>
    </PageSlide>
  );
}
