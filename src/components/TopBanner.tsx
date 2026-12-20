import Link from "next/link";
import { Icon, icons } from "./Icon";
import { campusBanner } from "@/lib/campus";

/** Thin red strip above the header on every page, carrying the Campus Connect headline from the client's document. */
export function TopBanner() {
  return (
    <Link
      href="/campus-connect#enquiry"
      className="banner-shine group relative block overflow-hidden bg-gradient-to-r from-primary-800 via-primary-600 to-primary-800 text-white"
    >
      {/* Faint dotted texture and a thin warm line along the bottom edge */}
      <span
        aria-hidden="true"
        className="absolute inset-0 opacity-15 [background-image:radial-gradient(white_1px,transparent_1px)] [background-size:14px_14px]"
      />
      <span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-orange-300/70 to-transparent"
      />
      <span className="container-page relative flex flex-wrap items-center justify-center gap-x-3 gap-y-1 py-2 text-center text-xs sm:text-sm">
        <span className="inline-flex items-center gap-2">
          <span className="hidden size-6 shrink-0 place-items-center rounded-full bg-white/15 ring-1 ring-white/25 sm:grid">
            <Icon path={icons.cap} className="size-3.5" />
          </span>
          <span>
            <strong className="font-bold tracking-wide">{campusBanner.title}</strong>
            <span aria-hidden="true" className="text-white/60">
              {" "}
              –{" "}
            </span>
            <span className="text-white/90">{campusBanner.text}</span>
          </span>
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-0.5 text-xs font-semibold text-primary-700 shadow-sm shadow-black/20 transition group-hover:-translate-y-px group-hover:shadow-md">
          {campusBanner.cta}
          <span className="transition-transform group-hover:translate-x-0.5" aria-hidden="true">
            →
          </span>
        </span>
      </span>
    </Link>
  );
}
