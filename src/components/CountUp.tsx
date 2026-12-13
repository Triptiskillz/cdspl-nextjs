"use client";

import { useEffect, useRef, useState } from "react";

const parse = (v: string) => v.match(/^(\D*)([\d,]+)(.*)$/);

/** Animates the numeric part of a value like "10,000+" or "85%" when scrolled into view. */
export function CountUp({ value, duration = 1600 }: { value: string; duration?: number }) {
  const match = parse(value);
  const target = match ? Number(match[2].replace(/,/g, "")) : 0;
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !target) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (t: number) => {
          const p = Math.min((t - start) / duration, 1);
          setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [target, duration]);

  if (!match) return <span>{value}</span>;
  const shown = n === null ? value : `${match[1]}${n.toLocaleString("en-IN")}${match[3]}`;
  return (
    <span ref={ref} className="tabular-nums">
      {shown}
    </span>
  );
}
