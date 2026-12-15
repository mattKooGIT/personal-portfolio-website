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
