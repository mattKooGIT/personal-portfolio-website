import Link from "next/link";
import { Container } from "@/components/container";

export default function NotFound() {
  return (
    <Container width="reading" className="pt-20 md:pt-32">
      <h1 className="text-5xl md:text-6xl">Page not found</h1>
      <p className="mt-6 text-lg text-muted">That page doesn&apos;t exist, or it has moved.</p>
      <Link href="/" className="mt-10 inline-block">
        Back to home
      </Link>
    </Container>
  );
}
