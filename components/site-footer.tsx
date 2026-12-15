import { site } from "@/content/site";
import { Container } from "./container";
import { GitHubIcon, LinkedInIcon, MailIcon } from "./icons";

const ICONS: Record<string, typeof MailIcon> = { LinkedIn: LinkedInIcon, GitHub: GitHubIcon };

async function currentYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function SiteFooter() {
  const year = await currentYear();
  return (
    <footer id="contact" className="mt-24 border-t border-line">
      <Container className="flex items-end justify-between gap-6 py-5 text-[12px] text-muted">
        <p>
          © {year} {site.name}
        </p>
        <div className="flex items-end gap-6">
          <h2 className="text-2xl font-semibold leading-none tracking-tight text-fg md:text-3xl">
            Connect
          </h2>
          <ul className="flex flex-col items-end gap-0.5">
          <li>
            <a href={`mailto:${site.email}`} className="nav-underline inline-flex items-center gap-1.5 hover:text-fg">
              <MailIcon />
              Email
            </a>
          </li>
          {site.links.map((link) => {
            const Icon = ICONS[link.label];
            return (
              <li key={link.href}>
                <a href={link.href} className="nav-underline inline-flex items-center gap-1.5 hover:text-fg">
                  {Icon && <Icon />}
                  {link.label}
                </a>
              </li>
            );
          })}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
