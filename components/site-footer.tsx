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
      <Container className="flex flex-col gap-4 py-10 text-[15px] text-muted md:flex-row md:justify-between">
        <p>
          © {year} {site.name}
        </p>
        <ul className="flex flex-wrap gap-6">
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
