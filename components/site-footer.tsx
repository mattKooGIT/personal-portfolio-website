import { site } from "@/content/site";
import { Container } from "./container";

async function currentYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function SiteFooter() {
  const year = await currentYear();
  return (
    <footer className="mt-32 border-t border-line">
      <Container className="flex flex-col gap-8 py-12 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-3xl md:text-4xl">Let&apos;s talk</h2>
          <p className="mt-3 text-[15px] text-muted">
            © {year} {site.name}
          </p>
        </div>
        <ul className="flex flex-wrap gap-6 text-[15px]">
          <li>
            <a href={`mailto:${site.email}`}>Email</a>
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
    </footer>
  );
}
