import Link from "next/link";
import { absoluteUrl } from "@/lib/site";
import { JsonLd } from "./JsonLd";

type Crumb = { href: string; label: string };

export function Breadcrumbs({ items, dark }: { items: Crumb[]; dark?: boolean }) {
  const all = [{ href: "/", label: "Home" }, ...items];
  return (
    <>
      <nav aria-label="Breadcrumb" className={`text-sm ${dark ? "text-slate-400" : "text-slate-500"}`}>
        <ol className="flex flex-wrap items-center gap-1.5">
          {all.map((c, i) => (
            <li key={c.href} className="flex items-center gap-1.5">
              {i > 0 && (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="opacity-50" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              )}
              {i === all.length - 1 ? (
                <span aria-current="page" className={`line-clamp-1 font-medium ${dark ? "text-white" : "text-primary-700"}`}>
                  {c.label}
                </span>
              ) : (
                <Link href={c.href} className={`transition ${dark ? "hover:text-white" : "hover:text-primary-600"}`}>
                  {c.label}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: c.label,
            item: absoluteUrl(c.href),
          })),
        }}
      />
    </>
  );
}
