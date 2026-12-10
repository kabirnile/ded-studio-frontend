import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Sparkles } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { SUPPORTED_LANGUAGES } from "@/data/showcase";

export const metadata: Metadata = {
  title: "Changelog",
  description: "Release history and feature highlights for DED Studio by Deducia, Inc.",
};

const HIGHLIGHTS = [
  "Native Windows Graphics Capture (wgc-capture) pipeline for low-overhead 60fps screen & window recording.",
  "Automatic click-based zooms & spring-interpolated silky cursor animations applied non-destructively.",
  "Dynamic webcam bubble overlay that automatically steps aside during close-up zooms.",
  "Portable .deducia project format preserving raw capture, dual audio tracks, zoom keyframes & cursor telemetry.",
  "Direct Windows .exe standalone NSIS installer (223 MB, SHA-256 verified) and official Microsoft Store MSIX (9P8V09H9G2SJ).",
  "Unrestricted 4K 60fps MP4 and looping GIF export with zero watermarks or commercial paywalls.",
  "Local-first on-device speech captions and voice sync—zero cloud uploads or forced login walls.",
  `Full localization across 13 languages: ${SUPPORTED_LANGUAGES.join(", ")}.`,
];

export default function ChangelogPage() {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 pb-24 pt-12 sm:px-6 sm:pt-16 lg:px-8">
      <div className="mb-12">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#6D9EFD]/25 bg-[#0052EE]/10 px-3.5 py-1 text-xs font-medium text-[#8BB4FF]">
          <Sparkles className="h-3.5 w-3.5" />
          Release Notes
        </span>
        <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          Changelog
        </h1>
        <p className="mt-3 text-base text-slate-400">
          Updates, native Windows engine milestones, and improvements in DED Studio.
        </p>
      </div>

      <div className="obsidian-card rounded-3xl p-6 sm:p-10">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-6">
          <div>
            <div className="flex items-center gap-3">
              <span className="rounded-xl bg-[#0052EE] px-3 py-1 font-mono text-sm font-bold text-white">
                v{SITE_CONFIG.version}
              </span>
              <h2 className="font-display text-2xl font-bold text-white">
                Initial Windows Public Release
              </h2>
            </div>
            <p className="mt-2 text-sm text-slate-400">
              Released {SITE_CONFIG.effectiveDate} · Published by {SITE_CONFIG.companyName}
            </p>
          </div>
          <div className="flex gap-2.5">
            <Link
              href="/download"
              className="inline-flex min-h-[40px] items-center rounded-xl bg-white/[0.07] px-4 text-xs font-semibold text-white hover:bg-white/[0.12]"
            >
              Download v{SITE_CONFIG.version}
            </Link>
          </div>
        </div>

        <ul className="mt-6 space-y-3.5 text-sm text-slate-300 sm:text-base">
          {HIGHLIGHTS.map((item) => (
            <li key={item} className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#6D9EFD]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-8 rounded-2xl border border-white/10 bg-[#06070b] p-4 font-mono text-xs text-slate-400">
          SHA-256 ({SITE_CONFIG.exeFileName}): {SITE_CONFIG.exeSha256}
        </div>
      </div>
    </div>
  );
}
