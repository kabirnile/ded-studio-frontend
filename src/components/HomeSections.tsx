import {
  Camera,
  Check,
  Film,
  FolderKanban,
  Globe,
  Lock,
  Mic,
  Monitor,
  Sliders,
  X as XIcon,
} from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { SUPPORTED_LANGUAGES } from "@/data/showcase";
import { MicrosoftStoreIcon, WindowsIcon } from "@/components/Icons";
import { AppleButton } from "@/components/ui/AppleButton";
import { CinematicBlurSection } from "@/components/motion/CinematicBlurSection";
import { BlurText } from "@/components/motion/BlurText";
import { MagneticWrap } from "@/components/motion/MagneticWrap";

const BENTO_FEATURES = [
  {
    icon: Monitor,
    title: "Native WGC Capture",
    description:
      "Low-overhead display and per-window capture built directly on Windows Graphics Capture.",
  },
  {
    icon: Camera,
    title: "Dynamic Webcam Bubble",
    description:
      "Facecam layers that shrink automatically out of your cursor path during product zooms.",
  },
  {
    icon: Mic,
    title: "Local Audio & Captions",
    description:
      "Dual microphone and system audio tracks paired with on-device speech transcription.",
  },
  {
    icon: Sliders,
    title: "Precision Timeline",
    description:
      "Refine 1.5x–3x zoom blocks, speed ramps, trims, and motion blur non-destructively.",
  },
  {
    icon: FolderKanban,
    title: "Portable .deducia Files",
    description:
      "Save every screen take, cursor trace, audio stem, and zoom keyframe in one workspace file.",
  },
  {
    icon: Film,
    title: "4K 60fps MP4 & GIF",
    description:
      "Hardware-accelerated 4K MP4 and looping GIF export with commercial rights included.",
  },
  {
    icon: Globe,
    title: "13 Built-In Languages",
    description: `Localized out of the box across ${SUPPORTED_LANGUAGES.slice(0, 4).join(", ")}, and 9 more.`,
  },
  {
    icon: Lock,
    title: "100% Local Privacy",
    description:
      "Zero cloud upload queues, zero login walls, and zero watermarks on your recordings.",
  },
] as const;

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Pick Source & Record",
    body: "Capture a display, window, or region with microphone, system sound, and webcam synced from frame zero.",
  },
  {
    step: "02",
    title: "Auto-Style & Edit",
    body: "DED Studio builds smooth click-driven zooms. Adjust wallpapers, radius, cursor scale, and captions.",
  },
  {
    step: "03",
    title: "Export 4K MP4 or GIF",
    body: "Render watermark-free 60fps MP4 videos up to 4K or looping GIFs for YouTube, X, and product launches.",
  },
] as const;

const COMPARISON_ROWS = [
  {
    feature: "Price & Licensing",
    ded: "₹0 Free Forever (GNU AGPL-3.0)",
    paid: "$9 – $29 / mo subscriptions",
  },
  {
    feature: "Native Windows 10 & 11",
    ded: "WGC native + Microsoft Store MSIX",
    paid: "macOS-only or web wrappers",
  },
  {
    feature: "Commercial Use & 4K 60fps",
    ded: "Included for personal & client work",
    paid: "Paywalled behind Pro plans",
  },
  {
    feature: "Watermarks & Login Walls",
    ded: "Zero watermarks · Offline on launch",
    paid: "Account or watermark limits",
  },
  {
    feature: "Privacy & Open Format",
    ded: "100% local .deducia project storage",
    paid: "Cloud telemetry & lock-in",
  },
] as const;

export function BentoAndWorkflowSection() {
  const topRow = BENTO_FEATURES.slice(0, 4);
  const bottomRow = BENTO_FEATURES.slice(4, 8);

  return (
    <>
      {/* Rearranged 2x4 Minimal Bento Grid */}
      <section className="relative px-4 sm:px-6">
        <div className="mx-auto max-w-[1140px]">
          <CinematicBlurSection className="mx-auto max-w-[640px] text-center">
            <BlurText
              as="h2"
              text="Everything built for <em>Windows</em> creators"
              className="font-display text-[32px] font-semibold leading-[1.06] tracking-[-0.028em] text-[#F5F5F7] sm:text-[44px] lg:text-[50px]"
            />
            <p className="mt-4 text-[15px] leading-[1.6] text-[#86868B] sm:text-[17px]">
              Native desktop performance without subscriptions, telemetry, or export watermarks.
            </p>
          </CinematicBlurSection>

          <div className="mt-12 space-y-4">
            <CinematicBlurSection className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {topRow.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-[24px] border border-white/[0.07] bg-[#0D0D0F] p-7 transition-colors duration-200 hover:border-white/[0.15]"
                  >
                    <Icon className="h-[19px] w-[19px] text-[#D1D1D6]" />
                    <h3 className="mt-5 font-sans text-[16px] font-medium tracking-[-0.015em] text-[#F5F5F7]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-[1.55] text-[#86868B]">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </CinematicBlurSection>

            <CinematicBlurSection className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {bottomRow.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-[24px] border border-white/[0.07] bg-[#0D0D0F] p-7 transition-colors duration-200 hover:border-white/[0.15]"
                  >
                    <Icon className="h-[19px] w-[19px] text-[#D1D1D6]" />
                    <h3 className="mt-5 font-sans text-[16px] font-medium tracking-[-0.015em] text-[#F5F5F7]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-[1.55] text-[#86868B]">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </CinematicBlurSection>
          </div>
        </div>
      </section>

      {/* 3-Step Minimalist Workflow Strip */}
      <section className="relative px-4 sm:px-6">
        <div className="mx-auto max-w-[1140px]">
          <CinematicBlurSection className="mx-auto max-w-[600px] text-center">
            <BlurText
              as="h2"
              text="From raw screen to <em>finished</em> launch"
              className="font-display text-[32px] font-semibold leading-[1.06] tracking-[-0.028em] text-[#F5F5F7] sm:text-[42px]"
            />
          </CinematicBlurSection>

          <CinematicBlurSection className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
            {WORKFLOW_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-[24px] border border-white/[0.07] bg-[#0D0D0F] p-7"
              >
                <span className="font-mono text-[12px] text-[#5C5C61]">{item.step}</span>
                <h3 className="mt-4 font-sans text-[17px] font-medium tracking-[-0.015em] text-[#F5F5F7]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.55] text-[#86868B]">{item.body}</p>
              </div>
            ))}
          </CinematicBlurSection>
        </div>
      </section>

      {/* Monochrome Comparison Spec Card */}
      <section id="why-ded-studio" className="relative scroll-mt-24 px-4 sm:px-6">
        <div className="mx-auto max-w-[960px]">
          <CinematicBlurSection className="mx-auto max-w-[600px] text-center">
            <BlurText
              as="h2"
              text="Free forever vs. <em>monthly</em> paywalls"
              className="font-display text-[32px] font-semibold leading-[1.06] tracking-[-0.028em] text-[#F5F5F7] sm:text-[44px]"
            />
            <p className="mt-4 text-[15px] leading-[1.6] text-[#86868B] sm:text-[17px]">
              Studio-grade screen motion without recurring seat taxes or cloud accounts.
            </p>
          </CinematicBlurSection>

          <CinematicBlurSection
            plateau={[0.16, 0.84]}
            className="mt-10 overflow-hidden rounded-[28px] border border-white/[0.07] bg-[#0E0E10]"
          >
            <div className="grid grid-cols-1 border-b border-white/[0.07] px-6 py-4 text-[12px] font-medium text-[#5C5C61] sm:grid-cols-12 sm:px-8">
              <div className="sm:col-span-4">Specification</div>
              <div className="hidden text-[#F5F5F7] sm:col-span-4 sm:block">DED Studio</div>
              <div className="hidden sm:col-span-4 sm:block">Paid Recorders</div>
            </div>

            <div className="divide-y divide-white/[0.06]">
              {COMPARISON_ROWS.map((row) => (
                <div
                  key={row.feature}
                  className="grid grid-cols-1 gap-3 px-6 py-5 sm:grid-cols-12 sm:items-center sm:px-8"
                >
                  <div className="font-sans text-[15px] font-medium text-[#F5F5F7] sm:col-span-4">
                    {row.feature}
                  </div>
                  <div className="flex items-start gap-2 text-[14px] text-[#D1D1D6] sm:col-span-4">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#F5F5F7]" />
                    <span>{row.ded}</span>
                  </div>
                  <div className="flex items-start gap-2 text-[14px] text-[#5C5C61] sm:col-span-4">
                    <XIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#5C5C61]" />
                    <span>{row.paid}</span>
                  </div>
                </div>
              ))}
            </div>
          </CinematicBlurSection>
        </div>
      </section>

      {/* Dual Download Cards */}
      <section id="download-hub" className="relative scroll-mt-24 px-4 sm:px-6">
        <div className="mx-auto max-w-[1040px]">
          <CinematicBlurSection className="mx-auto max-w-[600px] text-center">
            <BlurText
              as="h2"
              text="Install on <em>Windows</em> 10 & 11"
              className="font-display text-[32px] font-semibold leading-[1.06] tracking-[-0.028em] text-[#F5F5F7] sm:text-[44px]"
            />
          </CinematicBlurSection>

          <CinematicBlurSection
            plateau={[0.16, 0.84]}
            className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2"
          >
            {/* Direct .exe Installer Card */}
            <div className="flex flex-col justify-between rounded-[28px] border border-white/[0.08] bg-[#111113] p-7 sm:p-9">
              <div>
                <div className="flex items-center justify-between text-[12px] text-[#5C5C61]">
                  <span>Standalone x64 Installer</span>
                  <span className="font-mono">{SITE_CONFIG.exeSizeLabel}</span>
                </div>
                <h3 className="mt-4 font-display text-[26px] font-semibold tracking-[-0.02em] text-[#F5F5F7]">
                  Direct Windows .exe
                </h3>
                <p className="mt-2.5 text-[14px] leading-[1.6] text-[#86868B]">
                  Standalone NSIS setup from GitHub Releases for instant offline installation across
                  Windows 10 and Windows 11.
                </p>
                <div className="mt-5 rounded-2xl border border-white/[0.06] bg-[#0A0A0B] px-4 py-3">
                  <div className="text-[11px] text-[#5C5C61]">SHA-256</div>
                  <div className="mt-1 truncate font-mono text-[12px] text-[#86868B]">
                    {SITE_CONFIG.exeSha256}
                  </div>
                </div>
              </div>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <AppleButton variant="solid-dark" size="md" href={SITE_CONFIG.exeDownloadUrl}>
                  <WindowsIcon className="h-3.5 w-3.5 shrink-0" />
                  <span>Download .exe</span>
                </AppleButton>
                <AppleButton variant="quiet-dark" size="md" href="/download">
                  Verify SHA-256
                </AppleButton>
              </div>
            </div>

            {/* Microsoft Store Card */}
            <div className="flex flex-col justify-between rounded-[28px] border border-white/[0.08] bg-[#111113] p-7 sm:p-9">
              <div>
                <div className="flex items-center justify-between text-[12px] text-[#5C5C61]">
                  <span>Signed MSIX Package</span>
                  <span className="font-mono">{SITE_CONFIG.msStoreProductId}</span>
                </div>
                <h3 className="mt-4 font-display text-[26px] font-semibold tracking-[-0.02em] text-[#F5F5F7]">
                  Microsoft Store
                </h3>
                <p className="mt-2.5 text-[14px] leading-[1.6] text-[#86868B]">
                  Published directly by {SITE_CONFIG.companyName} with automatic Store updates and
                  zero Windows SmartScreen prompts.
                </p>
                <div className="mt-5 rounded-2xl border border-white/[0.06] bg-[#0A0A0B] px-4 py-3">
                  <div className="text-[11px] text-[#5C5C61]">Publisher</div>
                  <div className="mt-1 truncate text-[12px] text-[#86868B]">
                    {SITE_CONFIG.companyName} · Verified Store Release
                  </div>
                </div>
              </div>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <AppleButton
                  variant="solid-dark"
                  size="md"
                  href={SITE_CONFIG.msStoreUrl}
                  external
                >
                  <MicrosoftStoreIcon className="h-4 w-4 shrink-0" />
                  <span>Get on Microsoft Store</span>
                </AppleButton>
              </div>
            </div>
          </CinematicBlurSection>
        </div>
      </section>
    </>
  );
}

export function FinalCtaSection() {
  return (
    <section className="px-4 py-20 text-center sm:px-6 sm:py-28">
      <CinematicBlurSection plateau={[0.14, 0.86]} className="mx-auto max-w-[760px]">
        <div className="mx-auto mb-6 h-11 w-11 overflow-hidden rounded-xl bg-white">
          <img
            src="/brand/ded-studio-logo.png"
            alt="DED Studio Logo"
            className="h-full w-full object-contain"
            width={44}
            height={44}
          />
        </div>

        <BlurText
          as="h2"
          text="Start recording <em>beautifully</em>."
          className="font-display text-[36px] font-semibold leading-[1.05] tracking-[-0.03em] text-[#F5F5F7] sm:text-[52px] lg:text-[60px]"
        />

        <p className="mx-auto mt-4 max-w-[460px] text-[15px] leading-[1.6] text-[#86868B] sm:text-[17px]">
          Free forever for Windows 10 and 11. Zero watermarks, zero accounts, and 4K 60fps export
          ready from frame one.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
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
      </CinematicBlurSection>
    </section>
  );
}
