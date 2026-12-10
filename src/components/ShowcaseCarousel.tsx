"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { SHOWCASE_CAROUSEL_ITEMS } from "@/data/showcase";
import { SmartVideo } from "@/components/SmartVideo";
import { CinematicBlurSection } from "@/components/motion/CinematicBlurSection";
import { BlurText } from "@/components/motion/BlurText";

export function ShowcaseCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollTrack = (direction: "prev" | "next") => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.min(el.clientWidth * 0.72, 720);
    el.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: "smooth",
    });
  };

  return (
    <section id="showcase" className="relative scroll-mt-20 py-10 sm:py-16">
      <div className="mx-auto max-w-[1220px] px-4 sm:px-6">
        <CinematicBlurSection className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[680px]">
            <BlurText
              as="h2"
              text="Built for demos, <em>courses</em>, and launches"
              className="font-display text-[32px] font-semibold leading-[1.06] tracking-[-0.028em] text-[#F5F5F7] sm:text-[44px] lg:text-[52px]"
            />
            <p className="mt-4 text-[15px] leading-[1.6] text-[#86868B] sm:text-[17px]">
              Studio-ready Windows recordings crafted with automatic zooms, crisp framing, and 60fps
              playback.
            </p>
          </div>

          <div className="hidden items-center gap-2.5 md:flex">
            <button
              type="button"
              onClick={() => scrollTrack("prev")}
              aria-label="Scroll showcase left"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.16] bg-[#141416] text-[#F5F5F7] transition-all duration-200 hover:border-white/[0.3] hover:bg-[#1E1E22] active:scale-95"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack("next")}
              aria-label="Scroll showcase right"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.16] bg-[#141416] text-[#F5F5F7] transition-all duration-200 hover:border-white/[0.3] hover:bg-[#1E1E22] active:scale-95"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </CinematicBlurSection>
      </div>

      {/* Edge-to-edge frameless curved video track */}
      <CinematicBlurSection plateau={[0.1, 0.9]} className="relative mt-10 sm:mt-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-16 bg-gradient-to-r from-black to-transparent md:block lg:w-28"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 hidden w-16 bg-gradient-to-l from-black to-transparent md:block lg:w-28"
        />

        <div
          ref={trackRef}
          className="no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto px-4 pb-2 sm:gap-8 sm:px-6 lg:px-[max(1.5rem,calc((100vw-1220px)/2+1.5rem))]"
        >
          {SHOWCASE_CAROUSEL_ITEMS.map((item) => (
            <article
              key={item.id}
              className="flex w-[88vw] shrink-0 snap-center flex-col sm:w-[640px] sm:snap-start lg:w-[760px]"
            >
              <SmartVideo
                src={item.videoSrc}
                poster={item.posterSrc}
                ariaLabel={item.title}
                aspectClass="aspect-video"
                radiusClass="rounded-[22px] sm:rounded-[30px]"
              />
              <div className="mt-4 px-1">
                <div className="flex items-center gap-2.5 text-[12px] text-[#5C5C61]">
                  <span>{item.category}</span>
                  <span>·</span>
                  <span>{item.durationLabel} · 60fps</span>
                </div>
                <h3 className="mt-1.5 font-display text-[20px] font-medium tracking-[-0.02em] text-[#F5F5F7] sm:text-[22px]">
                  {item.title}
                </h3>
                <p className="mt-1 text-[14px] leading-[1.55] text-[#86868B]">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </CinematicBlurSection>
    </section>
  );
}
