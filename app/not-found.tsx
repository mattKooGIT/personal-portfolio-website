import { Container } from "@/components/container";
import { SlideLink } from "@/components/slide-link";
import { PageSlide } from "@/components/page-slide";
import { RiseWords } from "@/components/rise-words";

export default function NotFound() {
  return (
    <PageSlide>
      <Container width="reading" className="pt-20 md:pt-32">
        <RiseWords
          as="h1"
          text="Page not found"
          className="text-5xl md:text-6xl"
        />
        <p className="mt-6 text-lg text-muted">
          That page doesn&apos;t exist, or it has moved.
        </p>
        <SlideLink href="/" className="mt-10 inline-block">
          Back to home
        </SlideLink>
      </Container>
    </PageSlide>
  );
}
