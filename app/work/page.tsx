import type { Metadata } from "next";
import { Container } from "@/components/container";
import { WorkList } from "@/components/work-list";
import { getAllCaseStudies } from "@/lib/work";

export const metadata: Metadata = {
  title: "Work",
  description: "Selected case studies.",
};

export default function WorkPage() {
  return (
    <Container className="pt-20 md:pt-32">
      <h1 className="mb-16 text-5xl md:text-6xl">Work</h1>
      <WorkList items={getAllCaseStudies()} />
    </Container>
  );
}
