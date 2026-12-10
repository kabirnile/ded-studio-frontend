import type { Metadata } from "next";
import { SITE_CONFIG } from "@/config/site";
import { SUPPORTED_LANGUAGES } from "@/data/showcase";
import { AppleButton } from "@/components/ui/AppleButton";
import { BlurText } from "@/components/motion/BlurText";
import { CinematicBlurSection } from "@/components/motion/CinematicBlurSection";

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
    <div className="mx-auto w-full max-w-[820px] px-4 pb-24 pt-24 sm:px-6 sm:pt-28">
      <div className="mb-14">
        <p className="text-[12px] tracking-[0.04em] text-[#5C5C61]">Release Notes</p>
        <BlurText
          as="h1"
          priority
          text="Release <em>notes</em>"
          className="mt-3 font-display text-[36px] font-semibold leading-[1.06] tracking-[-0.03em] text-[#F5F5F7] sm:text-[52px]"
        />
        <p className="mt-4 text-[15px] leading-[1.6] text-[#86868B] sm:text-[17px]">
          Windows engine milestones and updates shipped in DED Studio.
        </p>
      </div>

      <CinematicBlurSection plateau={[0.1, 0.9]}>
        <div className="relative border-l border-white/[0.12] pl-6 sm:pl-8">
          <span
            aria-hidden="true"
            className="absolute -left-[4.5px] top-1.5 h-2 w-2 rounded-full bg-[#F5F5F7]"
          />

          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-6">
            <div>
              <div className="flex items-center gap-3">
                <span className="rounded-full border border-white/[0.14] bg-[#141416] px-3 py-0.5 font-mono text-[12px] font-medium text-[#F5F5F7]">
                  v{SITE_CONFIG.version}
                </span>
                <h2 className="font-display text-[24px] font-semibold tracking-[-0.02em] text-[#F5F5F7]">
                  Initial Windows Public Release
                </h2>
              </div>
              <p className="mt-2 text-[13px] text-[#86868B]">
                Released {SITE_CONFIG.effectiveDate} · Published by {SITE_CONFIG.companyName}
              </p>
            </div>
            <AppleButton variant="solid-dark" size="sm" href="/download">
              Download v{SITE_CONFIG.version}
            </AppleButton>
          </div>

          <ul className="mt-6 space-y-3.5 text-[15px] leading-[1.6] text-[#86868B]">
            {HIGHLIGHTS.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-white/40" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 rounded-2xl border border-white/[0.07] bg-[#0D0D0F] p-4 font-mono text-[12px] text-[#86868B]">
            SHA-256 ({SITE_CONFIG.exeFileName}): {SITE_CONFIG.exeSha256}
          </div>
        </div>
      </CinematicBlurSection>
    </div>
  );
}
