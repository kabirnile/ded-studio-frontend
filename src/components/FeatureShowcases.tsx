"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Layers, MousePointerClick, Sparkles, Video } from "lucide-react";
import { SmartVideo } from "@/components/SmartVideo";
import { SITE_CONFIG } from "@/config/site";
import { cn } from "@/lib/utils";

export function FeatureShowcases() {
  const [zoomTab, setZoomTab] = useState<"studio" | "scroll">("studio");
  const [webcamTab, setWebcamTab] = useState<"app" | "sheet">("app");
  const [cursorTab, setCursorTab] = useState<"ripple" | "scale">("ripple");

  return (
    <section id="features" className="relative scroll-mt-20 py-12 sm:py-20">
      <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:space-y-14 lg:px-8">
        {/* Showcase #1: Auto-zoom, silky cursor & beautiful backgrounds (Video Left / Copy Right) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="obsidian-card overflow-hidden rounded-3xl p-5 sm:p-8 lg:p-10"
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-3 lg:col-span-7">
              <SmartVideo
                src={
                  zoomTab === "studio"
                    ? "/videos/features/auto-zoom-cursor.mp4"
                    : "/videos/features/auto-zoom-alt.mp4"
                }
                poster={
                  zoomTab === "studio"
                    ? "/images/posters/auto-zoom-cursor.webp"
                    : "/images/posters/auto-zoom-alt.webp"
                }
                ariaLabel="Auto-zoom, silky cursor and studio backgrounds demo"
                className="rounded-2xl border border-white/10 shadow-2xl"
              />
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setZoomTab("studio")}
                  className={cn(
                    "min-h-[40px] rounded-xl px-3.5 text-xs font-semibold transition-all",
                    zoomTab === "studio"
                      ? "bg-[#0052EE] text-white shadow-[0_0_16px_rgba(0,82,238,0.4)]"
                      : "border border-white/10 bg-white/[0.04] text-slate-300 hover:bg-white/[0.08]"
                  )}
                >
                  Studio Framing & Zoom
                </button>
                <button
                  type="button"
                  onClick={() => setZoomTab("scroll")}
                  className={cn(
                    "min-h-[40px] rounded-xl px-3.5 text-xs font-semibold transition-all",
                    zoomTab === "scroll"
                      ? "bg-[#0052EE] text-white shadow-[0_0_16px_rgba(0,82,238,0.4)]"
                      : "border border-white/10 bg-white/[0.04] text-slate-300 hover:bg-white/[0.08]"
                  )}
                >
                  Smooth Scroll & Pointer
                </button>
              </div>
            </div>

            <div className="space-y-5 lg:col-span-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#6D9EFD]/25 bg-[#0052EE]/12 px-3 py-1 text-xs font-semibold text-[#8BB4FF]">
                <Sparkles className="h-3.5 w-3.5" />
                Automatic Motion Engine
              </span>
              <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
                Auto-zoom, silky cursor & beautiful backgrounds
              </h2>
              <p className="text-base leading-relaxed text-slate-300">
                DED Studio reads your Windows click telemetry and transforms jittery mouse paths
                into cinematic cursor glides, framed automatically over studio wallpapers and smooth
                shadow depth—so you spend less time keyframing and more time shipping.
              </p>
              <ul className="space-y-2.5 text-sm text-slate-400">
                <li className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#6D9EFD]" />
                  Spring-smoothed cursor motion with configurable easing
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#6D9EFD]" />
                  Automatic zoom placement around every meaningful click
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#6D9EFD]" />
                  Built-in wallpapers, gradients, blur, radius & padding
                </li>
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Showcase #2: Dynamic webcam bubble overlay (Copy Left / Video Right) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="obsidian-card overflow-hidden rounded-3xl p-5 sm:p-8 lg:p-10"
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="order-2 space-y-5 lg:order-1 lg:col-span-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#6D9EFD]/25 bg-[#0052EE]/12 px-3 py-1 text-xs font-semibold text-[#8BB4FF]">
                <Video className="h-3.5 w-3.5" />
                Dynamic Camera Framing
              </span>
              <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
                Dynamic webcam bubble overlay
              </h2>
              <p className="text-base leading-relaxed text-slate-300">
                Keep your presence personal without blocking UI controls. Smart webcam bubbles
                smoothly expand during introductions, tuck cleanly into the corner during deep dives,
                and stay perfectly synced with your microphone track.
              </p>
              <ul className="space-y-2.5 text-sm text-slate-400">
                <li className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#6D9EFD]" />
                  Smart corner shrink during zooms so UI never hides
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#6D9EFD]" />
                  Adjustable rounded corners, scale & mirror controls
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#6D9EFD]" />
                  Import external webcam & audio clips straight onto the timeline
                </li>
              </ul>
            </div>

            <div className="order-1 space-y-3 lg:order-2 lg:col-span-7">
              <SmartVideo
                src={
                  webcamTab === "app"
                    ? "/videos/features/dynamic-webcam-bubble.mp4"
                    : "/videos/features/webcam-spotlight-alt.mp4"
                }
                poster={
                  webcamTab === "app"
                    ? "/images/posters/dynamic-webcam-bubble.webp"
                    : "/images/posters/webcam-spotlight-alt.webp"
                }
                ariaLabel="Dynamic webcam bubble overlay demo"
                className="rounded-2xl border border-white/10 shadow-2xl"
              />
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setWebcamTab("app")}
                  className={cn(
                    "min-h-[40px] rounded-xl px-3.5 text-xs font-semibold transition-all",
                    webcamTab === "app"
                      ? "bg-[#0052EE] text-white shadow-[0_0_16px_rgba(0,82,238,0.4)]"
                      : "border border-white/10 bg-white/[0.04] text-slate-300 hover:bg-white/[0.08]"
                  )}
                >
                  Product Demo Bubble
                </button>
                <button
                  type="button"
                  onClick={() => setWebcamTab("sheet")}
                  className={cn(
                    "min-h-[40px] rounded-xl px-3.5 text-xs font-semibold transition-all",
                    webcamTab === "sheet"
                      ? "bg-[#0052EE] text-white shadow-[0_0_16px_rgba(0,82,238,0.4)]"
                      : "border border-white/10 bg-white/[0.04] text-slate-300 hover:bg-white/[0.08]"
                  )}
                >
                  Tutorial Spotlight Bubble
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Showcase #3: Intuitive timeline editing & .deducia projects (Image Left / Copy Right) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="obsidian-card overflow-hidden rounded-3xl p-5 sm:p-8 lg:p-10"
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-2xl border border-white/12 bg-[#0b0d14] shadow-2xl">
                <img
                  src="/images/showcase/timeline-editor.webp"
                  alt="DED Studio non-destructive timeline editing interface"
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>

            <div className="space-y-5 lg:col-span-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#6D9EFD]/25 bg-[#0052EE]/12 px-3 py-1 text-xs font-semibold text-[#8BB4FF]">
                <Layers className="h-3.5 w-3.5" />
                Non-Destructive Timeline
              </span>
              <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
                Intuitive timeline editing &{" "}
                <span className="font-mono text-[#6D9EFD]">{SITE_CONFIG.projectExtension}</span>{" "}
                projects
              </h2>
              <p className="text-base leading-relaxed text-slate-300">
                Use drag-and-drop timeline blocks to tweak zoom magnification, speed ramps, clip
                cuts, annotations, and dual microphone/system audio tracks. Save everything in a
                portable <code className="font-mono text-white">.deducia</code> workspace to resume
                editing anytime.
              </p>
              <ul className="space-y-2.5 text-sm text-slate-400">
                <li className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#6D9EFD]" />
                  Multi-track timeline for clips, 1.5x–3x zooms & annotations
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#6D9EFD]" />
                  Sample-accurate microphone & system audio synchronization
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#6D9EFD]" />
                  Double-click any <code className="font-mono text-slate-200">.deducia</code> file on
                  Windows to open instantly
                </li>
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Showcase #4: Tactile click ripples & post-capture cursor scaling (Copy Left / Video Right) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="obsidian-card overflow-hidden rounded-3xl p-5 sm:p-8 lg:p-10"
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="order-2 space-y-5 lg:order-1 lg:col-span-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#6D9EFD]/25 bg-[#0052EE]/12 px-3 py-1 text-xs font-semibold text-[#8BB4FF]">
                <MousePointerClick className="h-3.5 w-3.5" />
                Post-Capture Telemetry
              </span>
              <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
                Click effects, keystrokes & cursor scaling after capture
              </h2>
              <p className="text-base leading-relaxed text-slate-300">
                Because DED Studio tracks pointer vectors independently from raw display video, you
                can enlarge tiny cursors, swap pointer styles, add soft click ripples, or loop the
                cursor seamlessly back to start for infinite GIFs—all after recording stops.
              </p>
              <ul className="space-y-2.5 text-sm text-slate-400">
                <li className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#6D9EFD]" />
                  High-DPI crisp vector cursors at any zoom factor
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#6D9EFD]" />
                  Subtle click ripple animations & on-screen keystroke badges
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#6D9EFD]" />
                  Loop cursor position for seamless product GIF loops
                </li>
              </ul>
            </div>

            <div className="order-1 space-y-3 lg:order-2 lg:col-span-7">
              <SmartVideo
                src={
                  cursorTab === "ripple"
                    ? "/videos/features/click-effects-ripple.mp4"
                    : "/videos/features/cursor-size-scaling.mp4"
                }
                poster={
                  cursorTab === "ripple"
                    ? "/images/posters/click-effects-ripple.webp"
                    : "/images/posters/cursor-size-scaling.webp"
                }
                ariaLabel="Click ripples and cursor scaling demo"
                className="rounded-2xl border border-white/10 shadow-2xl"
              />
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setCursorTab("ripple")}
                  className={cn(
                    "min-h-[40px] rounded-xl px-3.5 text-xs font-semibold transition-all",
                    cursorTab === "ripple"
                      ? "bg-[#0052EE] text-white shadow-[0_0_16px_rgba(0,82,238,0.4)]"
                      : "border border-white/10 bg-white/[0.04] text-slate-300 hover:bg-white/[0.08]"
                  )}
                >
                  Click Ripples & Shortcuts
                </button>
                <button
                  type="button"
                  onClick={() => setCursorTab("scale")}
                  className={cn(
                    "min-h-[40px] rounded-xl px-3.5 text-xs font-semibold transition-all",
                    cursorTab === "scale"
                      ? "bg-[#0052EE] text-white shadow-[0_0_16px_rgba(0,82,238,0.4)]"
                      : "border border-white/10 bg-white/[0.04] text-slate-300 hover:bg-white/[0.08]"
                  )}
                >
                  Cursor Size & Loop Path
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
