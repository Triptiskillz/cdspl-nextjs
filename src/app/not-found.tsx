import type { Metadata } from "next";
import Link from "next/link";
import { Backdrop } from "@/components/Backdrop";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-b from-primary-50 to-white">
      <Backdrop />
      <div className="container-page flex flex-col items-center py-24 text-center sm:py-32">
        <p className="animate-in text-gradient text-8xl font-black tracking-tighter sm:text-9xl">404</p>
        <h1 className="animate-in mt-4 text-3xl font-extrabold tracking-tight text-secondary sm:text-4xl" style={{ "--d": "100ms" } as React.CSSProperties}>
          Page not found
        </h1>
        <p className="animate-in mt-4 max-w-md text-lg text-slate-600" style={{ "--d": "200ms" } as React.CSSProperties}>
          Sorry, we couldn&apos;t find the page you&apos;re looking for. It may have moved or no longer exists.
        </p>
        <div className="animate-in mt-10 flex flex-col gap-3 sm:flex-row" style={{ "--d": "300ms" } as React.CSSProperties}>
          <Link href="/" className="btn-primary group gap-2">
            <span className="transition-transform group-hover:-translate-x-1" aria-hidden="true">←</span> Go home
          </Link>
          <Link href="/wilp-program" className="btn-secondary">
            Browse programmes
          </Link>
        </div>
      </div>
    </section>
  );
}
