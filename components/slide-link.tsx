"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";
import { slideDirection, type SlideType } from "@/lib/slide";

type Props = Omit<ComponentProps<typeof Link>, "href" | "transitionTypes"> & {
  href: string;
  /** Force a direction, e.g. "previous case study" slides back. */
  direction?: SlideType;
};

/** A link whose page change slides in the direction of travel along the nav. */
export function SlideLink({ href, direction, ...props }: Props) {
  const pathname = usePathname();
  return (
    <Link
      href={href}
      transitionTypes={[direction ?? slideDirection(pathname, href)]}
      {...props}
    />
  );
}
