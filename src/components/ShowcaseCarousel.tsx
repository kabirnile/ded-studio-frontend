"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { SHOWCASE_CAROUSEL_ITEMS } from "@/data/showcase";
import { SmartVideo } from "@/components/SmartVideo";

export function ShowcaseCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollTrack = (direction: "prev" | "next") => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.min(el.clientWidth * 0.78, 520);
    el.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: "smooth",
    });
  };

  return (
    <section id="showcase" className="relative scroll-mt-20 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#6D9EFD]">
              Made with DED Studio
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Made for product demos, courses, tutorials, walkthroughs & social posts.
            </h2>
            <p className="mt-4 text-base text-slate-400 sm:text-lg">
              Swipe or scroll through studio-ready recordings engineered with smooth auto-zooms,
              crisp framing, and 60fps playback.
            </p>
          </div>

          {/* Desktop Carousel Arrows */}
          <div className="hidden items-center gap-2.5 md:flex">
            <button
              type="button"
              onClick={() => scrollTrack("prev")}
              aria-label="Scroll showcase left"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-slate-200 transition-all hover:border-white/25 hover:bg-white/[0.1] hover:text-white active:scale-95"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack("next")}
              aria-label="Scroll showcase right"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-slate-200 transition-all hover:border-white/25 hover:bg-white/[0.1] hover:text-white active:scale-95"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Touch-Swipeable Carousel Track */}
      <div className="relative mt-10">
        <div
          ref={trackRef}
          className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4 sm:px-6 lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))]"
        >
          {SHOWCASE_CAROUSEL_ITEMS.map((item) => (
            <article
              key={item.id}
              className="obsidian-card obsidian-card-hover flex w-[84vw] max-w-[460px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl sm:w-[400px] lg:w-[450px]"
            >
              <SmartVideo
                src={item.videoSrc}
                poster={item.posterSrc}
                ariaLabel={item.title}
                aspectClass="aspect-video"
                className="w-full border-b border-white/[0.07]"
              />
              <div className="flex flex-1 flex-col justify-between gap-3 p-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center rounded-full border border-[#6D9EFD]/25 bg-[#0052EE]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#8BB4FF]">
                      {item.category}
                    </span>
                    <span className="font-mono text-[11px] text-slate-500">
                      {item.durationLabel} · 60fps
                    </span>
                  </div>
                  <h3 className="mt-2.5 font-display text-lg font-bold tracking-tight text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                    {item.description}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
