"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

// Home hero background: a full-width video (/public/videos/hero.mp4, poster hero.jpg) with rounded bottom corners
// and a bright white haze at the top for the headline; the hero content sits on top as `children`.
// The video is a 25-second "college tour", 1080p / 24 fps at ~5 Mbps (plus a 2 Mbps 720p copy for phones,
// hero-720.mp4): six shots with 1 s dissolves — students arriving at the university entrance, walking across campus,
// a brick-arched corridor, studying in the hallway, the library stacks, a lecture at the blackboard. Warm, richer
// colour grade; the 30 fps clips play in gentle slow motion. Footage: Mixkit clips 4519, 4560, 28320, 28325, 50713
// and 4623 (mixkit.co, Mixkit Stock Video Free License: free for commercial use, no attribution needed).
// To use your own footage, replace hero.mp4, hero-720.mp4 and hero.jpg (and bump the ?v= below so browsers re-fetch).
export function HeroVideo({ children }: { children: ReactNode }) {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) video.current?.pause();
  }, []);

  const toggle = () => {
    const v = video.current;
    if (v?.paused) v.play().catch(() => {});
    else v?.pause();
  };

  return (
    <section className="relative isolate -mt-16 overflow-hidden rounded-b-[2rem] bg-slate-200 sm:-mt-[4.25rem] sm:rounded-b-[2.5rem] lg:-mt-[4.75rem]">
      <video
        ref={video}
        className="absolute inset-0 -z-20 size-full object-cover"
        poster="/videos/hero.jpg?v=3"
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      >
        {/* Full HD on larger screens; a lighter 720p copy on phones */}
        <source src="/videos/hero-720.mp4?v=3" type="video/mp4" media="(max-width: 767px)" />
        <source src="/videos/hero.mp4?v=3" type="video/mp4" />
      </video>
      {/* White haze from the top (behind the headline), light softening overall, gentle shade at the bottom */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-[38%] bg-gradient-to-b from-white/85 via-white/45 to-transparent" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-gradient-to-t from-black/35 to-transparent" />

      {children}

      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause background video" : "Play background video"}
        className="absolute top-24 right-4 z-10 grid size-9 place-items-center rounded-full bg-white/80 text-secondary shadow-md ring-1 ring-black/5 backdrop-blur transition hover:bg-white sm:top-28 sm:right-6 lg:top-32"
      >
        <svg viewBox="0 0 24 24" className="size-3.5" fill="currentColor" aria-hidden="true">
          <path d={playing ? "M6 4h4v16H6zM14 4h4v16h-4z" : "M8 4v16l12-8z"} />
        </svg>
      </button>
    </section>
  );
}
