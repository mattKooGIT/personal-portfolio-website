"use client";

import { SlideLink } from "./slide-link";
import { usePathname } from "next/navigation";

/** A nav link that marks itself as the current page (including sub-pages like /work/x). */
export function NavLink({
  href,
  children,
  className,
  onClick,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  const pathname = usePathname();
  // Files like the resume PDF open in a new tab rather than sliding to a page.
  if (/\.\w+$/.test(href)) {
    return (
      <a href={href} target="_blank" rel="noopener" className={className} onClick={onClick}>
        {children}
      </a>
    );
  }
  const current = pathname === href || pathname.startsWith(`${href}/`);
  return (
    <SlideLink
      href={href}
      aria-current={current ? "page" : undefined}
      className={className}
      onClick={onClick}
    >
      {children}
    </SlideLink>
  );
}
