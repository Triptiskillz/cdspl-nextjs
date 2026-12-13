"use client";

import { useState, type ReactNode } from "react";

/**
 * Header menu item. Closes its dropdown as soon as a link inside is clicked,
 * and keeps it closed until the pointer leaves — so a clicked menu never
 * stays open on top of the next one you hover.
 */
export function NavMenuItem({ className, children }: { className: string; children: ReactNode }) {
  const [closed, setClosed] = useState(false);

  return (
    <li
      className={className}
      data-closed={closed || undefined}
      onClick={(e) => {
        if ((e.target as Element).closest("a")) {
          setClosed(true);
          (document.activeElement as HTMLElement | null)?.blur();
        }
      }}
      onPointerLeave={() => setClosed(false)}
    >
      {children}
    </li>
  );
}
