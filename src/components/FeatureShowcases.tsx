"use client";

import { SmartVideo } from "@/components/SmartVideo";
import { CinematicBlurSection } from "@/components/motion/CinematicBlurSection";
import { VideoRevealStage } from "@/components/motion/VideoRevealStage";
import { BlurText } from "@/components/motion/BlurText";

interface FeatureStageItem {
  id: string;
  headline: string;
  description: string;
  type: "video" | "image";
  src: string;
  poster?: string;
  alt: string;
}

const PRIMARY_STAGES: FeatureStageItem[] = [
  {
    id: "auto-zoom",
    headline: "Auto-zoom, <em>silky</em> cursor & studio backgrounds",
    description:
      "Reads your Windows click telemetry and transforms raw mouse paths into calm cursor glides framed over curated wallpapers and depth.",
    type: "video",
    src: "/videos/features/auto-zoom-cursor.mp4",
    poster: "/images/posters/auto-zoom-cursor.webp",
    alt: "Auto-zoom, silky cursor and studio backgrounds demo",
  },
  {
    id: "webcam-bubble",
    headline: "Dynamic webcam <em>bubble</em> overlay",
    description:
      "Facecam framing that expands during introductions, steps neatly out of your cursor's path during zooms, and stays locked to your mic.",
    type: "video",
    src: "/videos/features/dynamic-webcam-bubble.mp4",
    poster: "/images/posters/dynamic-webcam-bubble.webp",
    alt: "Dynamic webcam bubble overlay demo",
  },
  {
    id: "timeline-editor",
    headline: "Intuitive <em>timeline</em> editing interface",
    description:
      "Adjust 1.5x–3x zoom blocks, speed ramps, trims, and dual microphone and system audio tracks inside portable .deducia project files.",
    type: "image",
    src: "/images/showcase/timeline-editor.webp",
    alt: "DED Studio non-destructive timeline editing interface",
  },
  {
    id: "smart-scroll",
    headline: "Smart scroll & <em>pointer</em> focus",
    description:
      "Hold viewer attention cleanly across dense docs, dashboards, and code editors with adaptive camera pacing.",
    type: "video",
    src: "/videos/features/auto-zoom-alt.mp4",
    poster: "/images/posters/auto-zoom-alt.webp",
    alt: "Smart scroll and pointer focus demo",
  },
  {
    id: "tutorial-spotlight",
    headline: "Tutorial <em>spotlight</em> mode",
    description:
      "Balance presenter warmth and crisp UI clarity with rounded corner bubbles, mirror controls, and external clip import.",
    type: "video",
    src: "/videos/features/webcam-spotlight-alt.mp4",
    poster: "/images/posters/webcam-spotlight-alt.webp",
    alt: "Tutorial spotlight webcam mode demo",
  },
];

export function FeatureShowcases() {
  return (
    <section id="features" className="relative scroll-mt-20 py-10 sm:py-16">
      <div className="mx-auto max-w-[1220px] space-y-24 px-4 sm:space-y-32 sm:px-6 lg:space-y-40">
        {PRIMARY_STAGES.map((stage) => (
          <div key={stage.id} className="space-y-8 sm:space-y-10">
            <CinematicBlurSection className="max-w-[660px]">
              <BlurText
                as="h2"
                text={stage.headline}
                className="font-display text-[30px] font-semibold leading-[1.07] tracking-[-0.028em] text-[#F5F5F7] sm:text-[42px] lg:text-[48px]"
              />
              <p className="mt-4 text-[15px] leading-[1.6] text-[#86868B] sm:text-[17px]">
                {stage.description}
              </p>
            </CinematicBlurSection>

            <VideoRevealStage>
              {stage.type === "video" ? (
                <SmartVideo
                  src={stage.src}
                  poster={stage.poster}
                  ariaLabel={stage.alt}
                  radiusClass="rounded-[22px] sm:rounded-[30px] lg:rounded-[34px]"
                />
              ) : (
                <div className="w-full overflow-hidden rounded-[22px] bg-black sm:rounded-[30px] lg:rounded-[34px]">
                  <img
                    src={stage.src}
                    alt={stage.alt}
                    className="block h-auto w-full select-none rounded-[22px] object-cover sm:rounded-[30px] lg:rounded-[34px]"
                  />
                </div>
              )}
            </VideoRevealStage>
          </div>
        ))}

        {/* Two-column wide borderless micro-motion gallery */}
        <div className="mx-auto max-w-[1240px] space-y-10">
          <CinematicBlurSection className="max-w-[620px]">
            <BlurText
              as="h2"
              text="Fine-grained <em>pointer</em> telemetry"
              className="font-display text-[30px] font-semibold leading-[1.07] tracking-[-0.028em] text-[#F5F5F7] sm:text-[42px]"
            />
            <p className="mt-4 text-[15px] leading-[1.6] text-[#86868B] sm:text-[17px]">
              Rescale vector cursors, trigger subtle click ripples, and loop pointer motion seamlessly
              after capture ends.
            </p>
          </CinematicBlurSection>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-8">
            <VideoRevealStage className="space-y-4">
              <SmartVideo
                src="/videos/features/click-effects-ripple.mp4"
                poster="/images/posters/click-effects-ripple.webp"
                ariaLabel="Click Ripples and Shortcuts demo"
                radiusClass="rounded-[22px] sm:rounded-[28px]"
              />
              <div className="px-1">
                <h3 className="font-display text-[21px] font-semibold tracking-[-0.02em] text-[#F5F5F7]">
                  Click Ripples &amp; Shortcuts
                </h3>
                <p className="mt-1.5 text-[14px] leading-[1.55] text-[#86868B]">
                  Highlight every interaction with crisp click rings and optional keystroke badges.
                </p>
              </div>
            </VideoRevealStage>

            <VideoRevealStage className="space-y-4">
              <SmartVideo
                src="/videos/features/cursor-size-scaling.mp4"
                poster="/images/posters/cursor-size-scaling.webp"
                ariaLabel="Adaptive Cursor Scaling demo"
                radiusClass="rounded-[22px] sm:rounded-[28px]"
              />
              <div className="px-1">
                <h3 className="font-display text-[21px] font-semibold tracking-[-0.02em] text-[#F5F5F7]">
                  Adaptive Cursor Scaling
                </h3>
                <p className="mt-1.5 text-[14px] leading-[1.55] text-[#86868B]">
                  Enlarge high-DPI cursors or return smoothly to start for seamless looping GIFs.
                </p>
              </div>
            </VideoRevealStage>
          </div>
        </div>
      </div>
    </section>
  );
}
