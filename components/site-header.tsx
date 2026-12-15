import Link from "next/link";
import { site } from "@/content/site";
import { Container } from "./container";
import { MobileMenu } from "./mobile-menu";
import { NavLink } from "./nav-link";
import { navItems } from "./nav-items";

export function SiteHeader() {
  return (
    <header className="relative">
      <Container className="flex items-center justify-between py-6">
        <Link href="/" className="font-medium no-underline">
          {site.name}
        </Link>
        <nav aria-label="Main">
          <ul className="hidden gap-8 text-[15px] md:flex">
            {navItems.map((item) => (
              <li key={item.href}>
                <NavLink
                  href={item.href}
                  className="nav-underline text-muted hover:text-fg aria-[current=page]:text-fg"
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <MobileMenu items={navItems} />
        </nav>
      </Container>
    </header>
  );
}
