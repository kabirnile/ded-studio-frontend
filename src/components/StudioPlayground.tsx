"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, SlidersHorizontal, Maximize2 } from "lucide-react";
import { STUDIO_WALLPAPERS } from "@/data/showcase";
import { cn } from "@/lib/utils";

type AspectKey = "16:9" | "9:16" | "1:1" | "4:3";

const ASPECT_OPTIONS: Array<{ key: AspectKey; label: string; hint: string; ratioClass: string }> = [
  { key: "16:9", label: "16:9", hint: "YouTube", ratioClass: "aspect-video w-full" },
  { key: "9:16", label: "9:16", hint: "Reels / Shorts", ratioClass: "aspect-[9/16] max-h-[360px] w-auto mx-auto" },
  { key: "1:1", label: "1:1", hint: "Square", ratioClass: "aspect-square max-h-[340px] w-auto mx-auto" },
  { key: "4:3", label: "4:3", hint: "Classic", ratioClass: "aspect-[4/3] max-h-[350px] w-full max-w-[480px] mx-auto" },
];

const SHADOW_PRESETS = [
  { id: "soft", label: "Soft", css: "0 16px 36px -10px rgba(0, 0, 0, 0.55)" },
  { id: "deep", label: "Deep", css: "0 28px 65px -12px rgba(0, 0, 0, 0.88)" },
  { id: "glow", label: "Cobalt Aura", css: "0 24px 60px -10px rgba(0, 82, 238, 0.55)" },
] as const;

export function StudioPlayground() {
  const [wallpaperIdx, setWallpaperIdx] = useState(0);
  const [aspectKey, setAspectKey] = useState<AspectKey>("16:9");
  const [paddingPx, setPaddingPx] = useState(28);
  const [radiusPx, setRadiusPx] = useState(16);
  const [shadowId, setShadowId] = useState<(typeof SHADOW_PRESETS)[number]["id"]>("deep");
  const [motionBlur, setMotionBlur] = useState(true);

  const wallpaper = STUDIO_WALLPAPERS[wallpaperIdx];
  const aspect = ASPECT_OPTIONS.find((a) => a.key === aspectKey) || ASPECT_OPTIONS[0];
  const shadow = SHADOW_PRESETS.find((s) => s.id === shadowId) || SHADOW_PRESETS[1];

  return (
    <section id="playground" className="relative scroll-mt-20 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1 text-xs font-medium text-[#8BB4FF]">
            <SlidersHorizontal className="h-3.5 w-3.5" />
            Interactive Studio Playground
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Customize your studio look live.
          </h2>
          <p className="mt-4 text-base text-slate-400 sm:text-lg">
            Switch wallpapers, frame padding, corner radius, shadow depth, motion blur, and target
            aspect ratios—just like inside DED Studio.
          </p>
        </div>

        <div className="obsidian-card mt-12 grid grid-cols-1 gap-8 rounded-3xl p-5 sm:p-8 lg:grid-cols-12">
          {/* Controls Panel */}
          <div className="space-y-6 lg:col-span-5">
            {/* Wallpaper Swatches */}
            <div>
              <div className="mb-2.5 flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                  Studio Wallpaper
                </span>
                <span className="text-xs text-slate-400">{wallpaper.label}</span>
              </div>
              <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-6 lg:grid-cols-3">
                {STUDIO_WALLPAPERS.map((wp, idx) => (
                  <button
                    key={wp.id}
                    type="button"
                    onClick={() => setWallpaperIdx(idx)}
                    aria-label={`Select ${wp.label} wallpaper`}
                    className={cn(
                      "group relative h-12 overflow-hidden rounded-xl border transition-all active:scale-95",
                      wallpaperIdx === idx
                        ? "border-[#6D9EFD] ring-2 ring-[#0052EE]/60"
                        : "border-white/10 opacity-75 hover:opacity-100"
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

            {/* Aspect Ratio Selector */}
            <div>
              <div className="mb-2.5 flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                  Aspect Ratio
                </span>
                <span className="font-mono text-xs text-[#8BB4FF]">{aspect.hint}</span>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {ASPECT_OPTIONS.map((opt) => (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => setAspectKey(opt.key)}
                    className={cn(
                      "min-h-[44px] rounded-xl px-2 py-2 text-center text-xs font-semibold transition-all",
                      aspectKey === opt.key
                        ? "bg-[#0052EE] text-white shadow-[0_0_16px_rgba(0,82,238,0.4)]"
                        : "border border-white/10 bg-white/[0.04] text-slate-300 hover:bg-white/[0.08]"
                    )}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Padding & Radius Sliders */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <div>
                <div className="mb-1.5 flex items-center justify-between text-xs">
                  <span className="font-medium text-slate-300">Frame Padding</span>
                  <span className="font-mono text-slate-400">{paddingPx}px</span>
                </div>
                <input
                  type="range"
                  min={12}
                  max={52}
                  value={paddingPx}
                  onChange={(e) => setPaddingPx(Number(e.target.value))}
                  aria-label="Frame padding"
                  className="h-2 w-full cursor-pointer accent-[#0052EE]"
                />
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between text-xs">
                  <span className="font-medium text-slate-300">Corner Radius</span>
                  <span className="font-mono text-slate-400">{radiusPx}px</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={28}
                  value={radiusPx}
                  onChange={(e) => setRadiusPx(Number(e.target.value))}
                  aria-label="Corner radius"
                  className="h-2 w-full cursor-pointer accent-[#0052EE]"
                />
              </div>
            </div>

            {/* Shadow & Motion Blur */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between lg:flex-col lg:items-stretch">
              <div className="flex flex-wrap items-center gap-2">
                {SHADOW_PRESETS.map((sp) => (
                  <button
                    key={sp.id}
                    type="button"
                    onClick={() => setShadowId(sp.id)}
                    className={cn(
                      "min-h-[40px] flex-1 rounded-xl px-3 py-1.5 text-xs font-medium transition-all",
                      shadowId === sp.id
                        ? "border border-[#6D9EFD]/50 bg-[#0052EE]/20 text-white"
                        : "border border-white/10 bg-white/[0.03] text-slate-400 hover:text-white"
                    )}
                  >
                    {sp.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setMotionBlur((prev) => !prev)}
                className={cn(
                  "flex min-h-[44px] items-center justify-between rounded-xl border px-4 py-2 text-xs font-medium transition-all",
                  motionBlur
                    ? "border-[#6D9EFD]/40 bg-[#0052EE]/15 text-white"
                    : "border-white/10 bg-white/[0.03] text-slate-400"
                )}
              >
                <span className="flex items-center gap-2">
                  <Sparkles className="h-3.5 w-3.5 text-[#6D9EFD]" />
                  Optics Motion Blur
                </span>
                <span className="font-mono text-[11px] uppercase">
                  {motionBlur ? "ON" : "OFF"}
                </span>
              </button>
            </div>
          </div>

          {/* Live Stage Preview */}
          <div className="flex items-center justify-center rounded-2xl border border-white/[0.07] bg-[#06070a] p-4 sm:p-6 lg:col-span-7">
            <motion.div
              layout
              transition={{ type: "spring", stiffness: 280, damping: 28 }}
              style={{ padding: `${paddingPx}px` }}
              className={cn(
                "relative flex items-center justify-center overflow-hidden rounded-2xl transition-shadow",
                aspect.ratioClass
              )}
            >
              {/* Wallpaper Backdrop */}
              <img
                src={wallpaper.src}
                alt={wallpaper.label}
                className="absolute inset-0 h-full w-full object-cover transition-all duration-300"
              />

              {/* Inner Mock Recording Window */}
              <motion.div
                layout
                transition={{ type: "spring", stiffness: 300, damping: 28 }}
                style={{
                  borderRadius: `${radiusPx}px`,
                  boxShadow: shadow.css,
                }}
                className="relative z-10 flex h-full w-full flex-col overflow-hidden border border-white/20 bg-[#0d1018]/95 backdrop-blur-md"
              >
                <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-3.5 py-2">
                  <div className="flex items-center gap-2">
                    <img
                      src="/brand/ded-studio-icon-192.png"
                      alt="DED Studio"
                      className="h-4 w-4 rounded-[4px]"
                    />
                    <span className="font-mono text-[11px] text-slate-300">
                      launch-demo.deducia
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[10px] font-medium text-[#8BB4FF]">
                    <Maximize2 className="h-3 w-3" />
                    <span>{aspect.label} · 60fps</span>
                  </div>
                </div>

                <div className="relative flex flex-1 flex-col justify-between p-4 sm:p-5">
                  <div className="space-y-2">
                    <div className="inline-flex items-center gap-1.5 rounded-full border border-[#6D9EFD]/30 bg-[#0052EE]/20 px-2.5 py-0.5 text-[10px] font-semibold text-[#9CC0FF]">
                      Auto-Zoom 1.6x Active
                    </div>
                    <div className="h-3 w-3/4 rounded-full bg-white/15" />
                    <div className="h-2.5 w-1/2 rounded-full bg-white/10" />
                  </div>

                  {/* Animated Cursor + Blur indicator */}
                  <div className="relative my-3 flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-3">
                    <div className="h-8 w-8 rounded-lg bg-[#0052EE]/30 ring-1 ring-[#6D9EFD]/40" />
                    <div className="flex-1 space-y-1.5">
                      <div className="h-2.5 w-2/3 rounded bg-white/20" />
                      <div className="h-2 w-1/3 rounded bg-white/10" />
                    </div>
                    <motion.div
                      animate={{ x: [0, 12, -4, 0], y: [0, -6, 4, 0] }}
                      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                      className={cn(
                        "h-4 w-4 rounded-full border-2 border-white bg-[#0052EE] shadow-lg",
                        motionBlur ? "blur-[0.6px]" : ""
                      )}
                    />
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-slate-400">
                    <span>Local Whisper Captions: Ready</span>
                    <span className="font-mono text-emerald-400">0% Watermark</span>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
