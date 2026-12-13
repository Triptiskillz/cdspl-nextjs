"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** Top-level header link that marks itself active for the current section. */
export function NavTopLink({
  href,
  className,
  hasMenu,
  match = [],
  children,
}: {
  href: string;
  className: string;
  hasMenu?: boolean;
  /** Extra paths (e.g. dropdown items) that also mark this link active. */
  match?: string[];
  children: ReactNode;
}) {
  const pathname = usePathname();
  const active = href === "/" ? pathname === "/" : [href, ...match].some((p) => pathname.startsWith(p));
  return (
    <Link
      href={href}
      className={className}
      aria-current={active ? "page" : undefined}
      aria-haspopup={hasMenu ? "true" : undefined}
    >
      {children}
    </Link>
  );
}
