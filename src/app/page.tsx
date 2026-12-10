import { SITE_CONFIG } from "@/config/site";
import { MicrosoftStoreIcon, WindowsIcon } from "@/components/Icons";
import { SmartVideo } from "@/components/SmartVideo";
import { ShowcaseCarousel } from "@/components/ShowcaseCarousel";
import { FeatureShowcases } from "@/components/FeatureShowcases";
import { StudioPlayground } from "@/components/StudioPlayground";
import { BentoAndWorkflowSection, FinalCtaSection } from "@/components/HomeSections";
import { UpiDonationSection } from "@/components/UpiDonationSection";
import { FaqSection } from "@/components/FaqSection";
import { AppleButton } from "@/components/ui/AppleButton";
import { BlurText } from "@/components/motion/BlurText";
import { CinematicBlurSection } from "@/components/motion/CinematicBlurSection";
import { VideoRevealStage } from "@/components/motion/VideoRevealStage";
import { MagneticWrap } from "@/components/motion/MagneticWrap";

const CAPABILITY_SPECS = [
  "4K 60fps Export",
  "Native WGC Capture",
  ".deducia Projects",
  "100% Local Privacy",
  "Microsoft Store Verified",
] as const;

export default function HomePage() {
  return (
    <div className="relative bg-black">
      {/* 1. ULTRA-MINIMAL HERO + LARGE FRAMELESS CURVED HERO VIDEO */}
      <section className="relative bg-black pb-8 pt-24 sm:pb-12 sm:pt-28">
        <div className="mx-auto flex max-w-[920px] flex-col items-center px-4 text-center sm:px-6">
          <div className="mb-4 h-[34px] w-[34px] overflow-hidden rounded-[9px] bg-white">
            <img
              src="/brand/ded-studio-logo.png"
              alt="DED Studio"
              className="h-full w-full object-contain"
              width={34}
              height={34}
            />
          </div>

          <BlurText
            as="h1"
            priority
            text="Make <em>beautiful</em> screen recordings"
            className="max-w-[780px] font-display text-[38px] font-semibold leading-[1.04] tracking-[-0.03em] text-[#F5F5F7] sm:text-[54px] lg:text-[66px]"
          />

          <p className="mx-auto mt-4 max-w-[520px] text-[15px] leading-[1.55] text-[#86868B] sm:text-[17px]">
            Free, open-source Windows studio for product demos, walkthroughs, and tutorials with
            auto-zoom, silky cursor motion, and 4K export.
          </p>

          <div className="mt-7 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
            <MagneticWrap className="w-full sm:w-auto">
              <AppleButton
                variant="solid-dark"
                size="md"
                href={SITE_CONFIG.exeDownloadUrl}
                className="w-full sm:w-auto"
              >
                <WindowsIcon className="h-3.5 w-3.5 shrink-0" />
                <span>Download for Windows</span>
              </AppleButton>
            </MagneticWrap>

            <MagneticWrap className="w-full sm:w-auto">
              <AppleButton
                variant="quiet-dark"
                size="md"
                href={SITE_CONFIG.msStoreUrl}
                external
                className="w-full sm:w-auto"
              >
                <MicrosoftStoreIcon className="h-4 w-4 shrink-0" />
                <span>Microsoft Store</span>
              </AppleButton>
            </MagneticWrap>
          </div>

          <p className="mt-3 text-[12px] text-[#5C5C61]">
            Windows 10 &amp; 11 (x64) · Free forever · Zero watermarks
          </p>
        </div>

        {/* Large Frameless Curved Hero Video */}
        <div className="mx-auto mt-10 max-w-[1260px] px-4 sm:mt-12 sm:px-6">
          <VideoRevealStage priority>
            <SmartVideo
              src="/videos/features/hero-studio-demo.mp4"
              poster="/images/posters/hero-studio-demo.webp"
              ariaLabel="DED Studio full-featured studio editor and background showcase"
              priority
              radiusClass="rounded-[24px] sm:rounded-[34px]"
            />
          </VideoRevealStage>
        </div>
      </section>

      {/* STACKED ONE-BY-ONE EDITORIAL MODULES ON PURE BLACK */}
      <div className="space-y-24 pb-12 sm:space-y-32 lg:space-y-40">
        {/* 2. QUIET CAPABILITIES STRIP */}
        <section className="px-4 pt-6 sm:px-6">
          <CinematicBlurSection className="mx-auto max-w-[1080px] border-y border-white/[0.06] py-8">
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[13px] text-[#86868B] sm:justify-between">
              {CAPABILITY_SPECS.map((spec) => (
                <div key={spec} className="flex items-center gap-2.5">
                  <span className="h-1 w-1 rounded-full bg-white/35" />
                  <span>{spec}</span>
                </div>
              ))}
            </div>
          </CinematicBlurSection>
        </section>

        {/* 3. LARGE FRAMELESS FEATURE VIDEO STAGES */}
        <FeatureShowcases />

        {/* 4. LARGE FRAMELESS COMPANY DEMO CAROUSEL */}
        <ShowcaseCarousel />

        {/* 5. INTERACTIVE STUDIO PLAYGROUND */}
        <StudioPlayground />

        {/* 6, 7, 8, 9. REARRANGED 2x4 BENTO GRID, 3-STEP WORKFLOW, COMPARISON & DUAL DOWNLOAD */}
        <BentoAndWorkflowSection />

        {/* 10. FOUNDER STORY & ₹50 UPI DONATION MODULE */}
        <UpiDonationSection id="donate" />

        {/* 11. MINIMAL HAIRLINE FAQ ACCORDION */}
        <FaqSection />

        {/* 12. FINAL QUIET APPLE KEYNOTE CTA */}
        <FinalCtaSection />
      </div>
    </div>
  );
}
