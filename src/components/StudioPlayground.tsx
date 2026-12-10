"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { STUDIO_WALLPAPERS } from "@/data/showcase";
import { CinematicBlurSection } from "@/components/motion/CinematicBlurSection";
import { BlurText } from "@/components/motion/BlurText";
import { cn } from "@/lib/utils";

type AspectKey = "16:9" | "9:16" | "1:1" | "4:3";

const ASPECT_OPTIONS: Array<{ key: AspectKey; label: string; hint: string; ratioClass: string }> = [
  { key: "16:9", label: "16:9", hint: "YouTube", ratioClass: "aspect-video w-full" },
  {
    key: "9:16",
    label: "9:16",
    hint: "Reels / Shorts",
    ratioClass: "aspect-[9/16] max-h-[360px] w-auto mx-auto",
  },
  {
    key: "1:1",
    label: "1:1",
    hint: "Square",
    ratioClass: "aspect-square max-h-[340px] w-auto mx-auto",
  },
  {
    key: "4:3",
    label: "4:3",
    hint: "Classic",
    ratioClass: "aspect-[4/3] max-h-[350px] w-full max-w-[480px] mx-auto",
  },
];

const SHADOW_PRESETS = [
  { id: "soft", label: "Soft", css: "0 16px 36px -10px rgba(0, 0, 0, 0.55)" },
  { id: "deep", label: "Deep", css: "0 28px 65px -12px rgba(0, 0, 0, 0.88)" },
  { id: "elevated", label: "Elevated", css: "0 36px 84px -14px rgba(0, 0, 0, 0.96)" },
] as const;

export function StudioPlayground() {
  const [wallpaperIdx, setWallpaperIdx] = useState(0);
  const [aspectKey, setAspectKey] = useState<AspectKey>("16:9");
  const [paddingPx, setPaddingPx] = useState(28);
  const [radiusPx, setRadiusPx] = useState(18);
  const [backdropBlurPx, setBackdropBlurPx] = useState(0);
  const [shadowId, setShadowId] = useState<(typeof SHADOW_PRESETS)[number]["id"]>("deep");
  const [motionBlur, setMotionBlur] = useState(true);

  const wallpaper = STUDIO_WALLPAPERS[wallpaperIdx];
  const aspect = ASPECT_OPTIONS.find((a) => a.key === aspectKey) || ASPECT_OPTIONS[0];
  const shadow = SHADOW_PRESETS.find((s) => s.id === shadowId) || SHADOW_PRESETS[1];

  return (
    <section id="playground" className="relative scroll-mt-20 px-4 sm:px-6">
      <div className="mx-auto max-w-[1140px]">
        <CinematicBlurSection className="mx-auto max-w-[640px] text-center">
          <BlurText
            as="h2"
            text="Customize your <em>studio</em> canvas"
            className="font-display text-[32px] font-semibold leading-[1.06] tracking-[-0.028em] text-[#F5F5F7] sm:text-[44px] lg:text-[50px]"
          />
          <p className="mt-4 text-[15px] leading-[1.6] text-[#86868B] sm:text-[17px]">
            Switch studio wallpapers, padding, corner radius, blur, shadow depth, and aspect ratios
            in real time.
          </p>
        </CinematicBlurSection>

        <CinematicBlurSection
          plateau={[0.14, 0.86]}
          className="mt-10 grid grid-cols-1 gap-8 rounded-[28px] border border-white/[0.07] bg-[#111113] p-6 sm:mt-12 sm:p-10 lg:grid-cols-12"
        >
          {/* Controls Panel */}
          <div className="space-y-6 lg:col-span-5">
            {/* Wallpapers */}
            <div>
              <div className="mb-2.5 flex items-center justify-between text-[12px]">
                <span className="font-medium text-[#D1D1D6]">Studio Wallpaper</span>
                <span className="text-[#5C5C61]">{wallpaper.label}</span>
              </div>
              <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-6 lg:grid-cols-3">
                {STUDIO_WALLPAPERS.map((wp, idx) => (
                  <button
                    key={wp.id}
                    type="button"
                    onClick={() => setWallpaperIdx(idx)}
                    aria-label={`Select ${wp.label} wallpaper`}
                    className={cn(
                      "group relative h-12 overflow-hidden rounded-xl border transition-all duration-200 active:scale-95",
                      wallpaperIdx === idx
                        ? "border-white/75 ring-2 ring-white/25"
                        : "border-white/[0.08] opacity-70 hover:opacity-100"
                    )}
                  >
                    <img
                      src={wp.src}
                      alt={wp.label}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Aspect Ratio Selector with Liquid layoutId Pill */}
            <div>
              <div className="mb-2.5 flex items-center justify-between text-[12px]">
                <span className="font-medium text-[#D1D1D6]">Aspect Ratio</span>
                <span className="font-mono text-[#5C5C61]">{aspect.hint}</span>
              </div>
              <div className="grid grid-cols-4 gap-1.5 rounded-2xl border border-white/[0.07] bg-[#0A0A0B] p-1">
                {ASPECT_OPTIONS.map((opt) => {
                  const active = aspectKey === opt.key;
                  return (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() => setAspectKey(opt.key)}
                      className={cn(
                        "relative min-h-[40px] rounded-xl px-2 text-center text-[12px] font-medium transition-colors",
                        active ? "text-black" : "text-[#86868B] hover:text-[#F5F5F7]"
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId="playground-aspect-pill"
                          transition={{ type: "spring", stiffness: 360, damping: 32 }}
                          className="absolute inset-0 rounded-xl bg-[#F5F5F7]"
                        />
                      )}
                      <span className="relative z-10">{opt.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Monochrome Sliders */}
            <div className="space-y-4">
              <div>
                <div className="mb-1.5 flex items-center justify-between text-[12px]">
                  <span className="font-medium text-[#D1D1D6]">Frame Padding</span>
                  <span className="font-mono text-[#5C5C61]">{paddingPx}px</span>
                </div>
                <input
                  type="range"
                  min={12}
                  max={52}
                  value={paddingPx}
                  onChange={(e) => setPaddingPx(Number(e.target.value))}
                  aria-label="Frame padding"
                  className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-white/[0.12] accent-[#F5F5F7]"
                />
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between text-[12px]">
                  <span className="font-medium text-[#D1D1D6]">Corner Radius</span>
                  <span className="font-mono text-[#5C5C61]">{radiusPx}px</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={28}
                  value={radiusPx}
                  onChange={(e) => setRadiusPx(Number(e.target.value))}
                  aria-label="Corner radius"
                  className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-white/[0.12] accent-[#F5F5F7]"
                />
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between text-[12px]">
                  <span className="font-medium text-[#D1D1D6]">Backdrop Blur</span>
                  <span className="font-mono text-[#5C5C61]">{backdropBlurPx}px</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={18}
                  value={backdropBlurPx}
                  onChange={(e) => setBackdropBlurPx(Number(e.target.value))}
                  aria-label="Backdrop blur"
                  className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-white/[0.12] accent-[#F5F5F7]"
                />
              </div>
            </div>

            {/* Shadow & Motion Blur */}
            <div className="space-y-3">
              <div className="grid grid-cols-3 gap-1.5 rounded-2xl border border-white/[0.07] bg-[#0A0A0B] p-1">
                {SHADOW_PRESETS.map((sp) => {
                  const active = shadowId === sp.id;
                  return (
                    <button
                      key={sp.id}
                      type="button"
                      onClick={() => setShadowId(sp.id)}
                      className={cn(
                        "relative min-h-[38px] rounded-xl px-2 text-[12px] font-medium transition-colors",
                        active ? "text-black" : "text-[#86868B] hover:text-[#F5F5F7]"
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId="playground-shadow-pill"
                          transition={{ type: "spring", stiffness: 360, damping: 32 }}
                          className="absolute inset-0 rounded-xl bg-[#F5F5F7]"
                        />
                      )}
                      <span className="relative z-10">{sp.label}</span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setMotionBlur((prev) => !prev)}
                className="flex min-h-[44px] w-full items-center justify-between rounded-2xl border border-white/[0.08] bg-[#0A0A0B] px-4 py-2 text-[13px] font-medium text-[#D1D1D6] transition-colors hover:border-white/[0.18] hover:text-white"
              >
                <span>Optics Motion Blur</span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#86868B]">
                  {motionBlur ? "ON" : "OFF"}
                </span>
              </button>
            </div>
          </div>

          {/* Live Stage Preview */}
          <div className="flex items-center justify-center rounded-2xl border border-white/[0.06] bg-black p-4 sm:p-6 lg:col-span-7">
            <motion.div
              layout
              transition={{ type: "spring", stiffness: 280, damping: 28 }}
              style={{ padding: `${paddingPx}px` }}
              className={cn(
                "relative flex items-center justify-center overflow-hidden rounded-[22px]",
                aspect.ratioClass
              )}
            >
              <img
                src={wallpaper.src}
                alt={wallpaper.label}
                style={{
                  filter: backdropBlurPx > 0 ? `blur(${backdropBlurPx}px)` : undefined,
                  transform: backdropBlurPx > 0 ? "scale(1.06)" : undefined,
                }}
                className="absolute inset-0 h-full w-full object-cover transition-all duration-300"
              />

              <motion.div
                layout
                transition={{ type: "spring", stiffness: 300, damping: 28 }}
                style={{
                  borderRadius: `${radiusPx}px`,
                  boxShadow: shadow.css,
                }}
                className="relative z-10 flex h-full w-full flex-col overflow-hidden border border-white/[0.16] bg-[#0A0A0C]/92 backdrop-blur-md"
              >
                <div className="flex items-center justify-between border-b border-white/[0.08] px-3.5 py-2">
                  <div className="flex items-center gap-2">
                    <div className="h-4 w-4 overflow-hidden rounded-[4px] bg-white">
                      <img
                        src="/brand/ded-studio-logo.png"
                        alt="DED Studio"
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <span className="font-mono text-[11px] text-[#86868B]">
                      launch-demo.deducia
                    </span>
                  </div>
                  <span className="font-mono text-[10px] text-[#5C5C61]">
                    {aspect.label} · 60fps
                  </span>
                </div>

                <div className="relative flex flex-1 flex-col justify-between p-4 sm:p-5">
                  <div className="space-y-2">
                    <div className="inline-flex rounded-full border border-white/[0.12] bg-white/[0.05] px-2.5 py-0.5 text-[10px] font-medium text-[#D1D1D6]">
                      Auto-Zoom 1.6x
                    </div>
                    <div className="h-2.5 w-3/4 rounded-full bg-white/[0.12]" />
                    <div className="h-2 w-1/2 rounded-full bg-white/[0.07]" />
                  </div>

                  <div className="relative my-3 flex items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.03] p-3">
                    <div className="h-8 w-8 rounded-lg border border-white/[0.1] bg-white/[0.06]" />
                    <div className="flex-1 space-y-1.5">
                      <div className="h-2 w-2/3 rounded bg-white/[0.15]" />
                      <div className="h-1.5 w-1/3 rounded bg-white/[0.08]" />
                    </div>
                    <motion.div
                      animate={{ x: [0, 12, -4, 0], y: [0, -6, 4, 0] }}
                      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                      className={cn(
                        "h-4 w-4 rounded-full border-2 border-white bg-[#1A1A1D]",
                        motionBlur ? "blur-[0.5px]" : ""
                      )}
                    />
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-[#5C5C61]">
                    <span>Local Captions Ready</span>
                    <span>0% Watermark</span>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </CinematicBlurSection>
      </div>
    </section>
  );
}
