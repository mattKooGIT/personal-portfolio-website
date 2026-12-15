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
      <Container className="flex items-end justify-between gap-8 py-8 text-[14px] text-muted">
        <p>
          © {year} {site.name}
        </p>
        <ul className="flex flex-col items-end gap-1">
          <li>
            <a href={`mailto:${site.email}`} className="nav-underline hover:text-fg">
              Email
            </a>
          </li>
          {site.links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="nav-underline hover:text-fg">
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a href={site.resumeHref} className="nav-underline hover:text-fg">
              Resume
            </a>
          </li>
        </ul>
      </Container>
    </footer>
  );
}
