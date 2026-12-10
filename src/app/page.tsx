import { Sparkles } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { MicrosoftStoreIcon, WindowsIcon } from "@/components/Icons";
import { SmartVideo } from "@/components/SmartVideo";
import { ShowcaseCarousel } from "@/components/ShowcaseCarousel";
import { FeatureShowcases } from "@/components/FeatureShowcases";
import { StudioPlayground } from "@/components/StudioPlayground";
import { BentoAndWorkflowSection, FinalCtaSection } from "@/components/HomeSections";
import { UpiDonationSection } from "@/components/UpiDonationSection";
import { FaqSection } from "@/components/FaqSection";

const CAPABILITY_METRICS = [
  "4K · 60 FPS Export",
  "WGC Native Windows Capture",
  "100% Local & Private",
  ".deducia Portable Projects",
  "Microsoft Store Verified",
] as const;

export default function HomePage() {
  return (
    <div className="relative">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden pb-14 pt-12 sm:pb-20 sm:pt-16 lg:pt-20">
        {/* Radial Cobalt Glow Backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-[540px] w-[960px] -translate-x-1/2 -translate-y-1/4 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,82,238,0.22)_0%,rgba(109,158,253,0.06)_45%,transparent_72%)] blur-2xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 rounded-full border border-[#6D9EFD]/25 bg-[#0052EE]/10 px-4 py-1.5 text-xs font-medium text-[#9CC0FF] shadow-[0_0_24px_rgba(0,82,238,0.2)] sm:text-sm">
              <Sparkles className="h-3.5 w-3.5 text-[#6D9EFD]" />
              <span>DED Studio v{SITE_CONFIG.version} for Windows · Free & Open Source</span>
            </div>

            {/* Bold Screen-Studio-Scale Headline */}
            <h1 className="mt-6 font-display text-[clamp(2.45rem,6vw,4.75rem)] font-extrabold leading-[1.06] tracking-[-0.035em] text-white">
              Beautiful screen recordings in minutes.
            </h1>

            {/* Crisp Subheadline */}
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg lg:text-xl">
              The native Windows recorder that handles the hard parts:{" "}
              <strong className="font-semibold text-white">
                automatic zoom, silky cursor animation, dynamic webcam bubbles,{" "}
                <code className="font-mono text-[#8BB4FF]">{SITE_CONFIG.projectExtension}</code>{" "}
                projects
              </strong>
              , and watermark-free 4K 60fps MP4 & GIF exports.
            </p>

            {/* Dual Primary CTAs */}
            <div className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row sm:gap-4">
              <a
                href={SITE_CONFIG.exeDownloadUrl}
                className="group inline-flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-2xl bg-[#0052EE] px-7 py-3.5 text-base font-semibold text-white shadow-[0_0_32px_rgba(0,82,238,0.5)] transition-all hover:bg-[#2B70FF] hover:shadow-[0_0_40px_rgba(43,112,255,0.68)] active:scale-[0.98] sm:w-auto"
              >
                <WindowsIcon className="h-4 w-4 shrink-0" />
                <span>Download for Windows (.exe)</span>
              </a>

              <a
                href={SITE_CONFIG.msStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-2xl border border-white/14 bg-white/[0.05] px-7 py-3.5 text-base font-medium text-slate-100 backdrop-blur-md transition-all hover:border-white/28 hover:bg-white/[0.1] active:scale-[0.98] sm:w-auto"
              >
                <MicrosoftStoreIcon className="h-4 w-4 shrink-0" />
                <span>Get it on Microsoft Store</span>
              </a>
            </div>

            <p className="mt-3 text-xs text-slate-400 sm:text-sm">
              Windows 10/11 x64 · v{SITE_CONFIG.version} · {SITE_CONFIG.exeSizeLabel} · Free &
              Open Source
            </p>
          </div>

          {/* Hero Studio Showcase Video Frame */}
          <div className="relative mx-auto mt-10 max-w-6xl sm:mt-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 rounded-[32px] bg-[radial-gradient(ellipse_at_center,rgba(0,82,238,0.22)_0%,transparent_70%)] blur-2xl"
            />
            <div className="obsidian-card relative overflow-hidden rounded-2xl p-1.5 shadow-[0_30px_100px_-20px_rgba(0,0,0,0.9)] sm:rounded-3xl sm:p-2">
              {/* Custom DED Studio Desktop Window Titlebar */}
              <div className="flex items-center justify-between border-b border-white/[0.07] bg-[#0b0d14]/90 px-4 py-2.5 rounded-t-[14px] sm:rounded-t-[20px]">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-5 w-5 items-center justify-center overflow-hidden rounded-[5px] bg-white">
                    <img
                      src="/brand/ded-studio-icon-192.png"
                      alt="DED Studio"
                      className="h-full w-full object-contain"
                      width={20}
                      height={20}
                    />
                  </div>
                  <span className="font-display text-xs font-semibold text-white">DED Studio</span>
                  <span className="hidden rounded bg-white/[0.06] px-2 py-0.5 font-mono text-[11px] text-slate-400 sm:inline-block">
                    LaunchDemo{SITE_CONFIG.projectExtension}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-[11px] text-slate-400">
                  <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  <span className="font-mono">4K · 60 FPS</span>
                </div>
              </div>

              <SmartVideo
                src="/videos/features/hero-studio-demo.mp4"
                poster="/images/posters/hero-studio-demo.webp"
                ariaLabel="DED Studio full-featured studio editor and background showcase"
                priority
                aspectClass="aspect-[16/8.4]"
                className="rounded-b-[14px] sm:rounded-b-[20px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. CAPABILITIES METRICS STRIP */}
      <section className="border-y border-white/[0.07] bg-[#08090e]/80">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-8 gap-y-3 px-4 py-5 text-xs font-medium text-slate-300 sm:justify-between sm:px-6 sm:text-sm lg:px-8">
          {CAPABILITY_METRICS.map((metric) => (
            <div key={metric} className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#6D9EFD]" />
              <span>{metric}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 3. SCREEN STUDIO–STYLE COMPANY DEMO VIDEO CAROUSEL */}
      <ShowcaseCarousel />

      {/* 4, 5, 6. RECORDLY-STYLE ALTERNATING FEATURE VIDEO & IMAGE SHOWCASES */}
      <FeatureShowcases />

      {/* 7. INTERACTIVE STUDIO PLAYGROUND */}
      <StudioPlayground />

      {/* 8, 9, 10, 11. BENTO GRID, 3-STEP WORKFLOW, COMPARISON & DUAL DOWNLOAD HUB */}
      <BentoAndWorkflowSection />

      {/* 12. FOUNDER SPOTLIGHT & ₹50 UPI DONATION QR SECTION */}
      <UpiDonationSection id="donate" />

      {/* 13. FAQ ACCORDION + FINAL CTA */}
      <FaqSection />
      <FinalCtaSection />
    </div>
  );
}
