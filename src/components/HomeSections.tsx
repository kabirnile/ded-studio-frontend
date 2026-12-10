import Link from "next/link";
import {
  Camera,
  Check,
  Download,
  Film,
  FolderKanban,
  Globe,
  HardDriveDownload,
  Lock,
  Mic,
  Monitor,
  ShieldCheck,
  Sliders,
  X as XIcon,
} from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { SUPPORTED_LANGUAGES } from "@/data/showcase";
import { MicrosoftStoreIcon, WindowsIcon } from "@/components/Icons";

const BENTO_FEATURES = [
  {
    icon: Monitor,
    title: "Native WGC Windows Capture",
    description:
      "Built on Windows Graphics Capture (wgc-capture) for low-overhead, crisp display and per-window capture on Windows 10 & 11.",
    badge: "wgc-capture",
  },
  {
    icon: Camera,
    title: "Dynamic Webcam Bubble",
    description:
      "Round or rounded-rect facecam overlays that smoothly shrink out of your cursor's path during zoomed product walkthroughs.",
    badge: "Smart Framing",
  },
  {
    icon: Mic,
    title: "Crystal Audio & Local Captions",
    description:
      "Dual-track microphone and system audio recording paired with on-device speech captions—zero cloud audio uploads.",
    badge: "Local Whisper",
  },
  {
    icon: Sliders,
    title: "Precision Timeline Editor",
    description:
      "Adjust 1.5x–3x zoom timing, trim segments, tune speed ramps, and style motion blur directly on an intuitive multi-track timeline.",
    badge: "Non-Destructive",
  },
  {
    icon: FolderKanban,
    title: "Portable .deducia Projects",
    description:
      "Every raw screen take, cursor trace, audio track, and zoom keyframe saves cleanly into a single .deducia project file.",
    badge: ".deducia",
  },
  {
    icon: Film,
    title: "4K 60fps MP4 & GIF Export",
    description:
      "Export crisp hardware-encoded MP4s up to 4K 60fps or seamless looping GIFs with zero watermarks and commercial rights included.",
    badge: "Zero Watermark",
  },
  {
    icon: Globe,
    title: "13 Built-In Languages",
    description: `Localized UI out of the box including ${SUPPORTED_LANGUAGES.slice(0, 6).join(", ")}, and 7 more languages worldwide.`,
    badge: "13 Locales",
  },
  {
    icon: Lock,
    title: "100% Offline Local-First Privacy",
    description:
      "No forced login wall, no telemetry traps, and zero remote rendering queues. Your recordings stay strictly on your PC.",
    badge: "Private by Design",
  },
];

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Pick Source & Record",
    body: "Select an entire monitor, specific window, or custom region—with microphone, system sound, and webcam synced from frame zero.",
  },
  {
    step: "02",
    title: "Auto-Zoom & Style",
    body: "DED Studio automatically builds smooth zooms from your clicks. Customize wallpapers, padding, cursor scale, and captions in seconds.",
  },
  {
    step: "03",
    title: "Export 4K MP4 or GIF",
    body: "Render watermark-free 60fps MP4 videos up to 4K or looping GIFs for YouTube, X, documentation, and product launches.",
  },
];

const COMPARISON_ROWS = [
  {
    feature: "Price & Licensing",
    ded: "₹0 Free Forever (GNU AGPL-3.0)",
    paid: "$9 – $29 / mo recurring subscriptions",
    dedGood: true,
  },
  {
    feature: "Native Windows 10 & 11",
    ded: "WGC native + Microsoft Store MSIX",
    paid: "macOS-only or heavy web wrappers",
    dedGood: true,
  },
  {
    feature: "4K 60fps & Commercial Use",
    ded: "Unlocked for all personal & client work",
    paid: "Often paywalled behind Pro tiers",
    dedGood: true,
  },
  {
    feature: "Watermarks & Login Walls",
    ded: "Zero watermarks · Offline from launch",
    paid: "Account required · Watermarks on free tier",
    dedGood: true,
  },
  {
    feature: "Privacy & Local Storage",
    ded: "100% local .deducia project storage",
    paid: "Cloud telemetry & external processing",
    dedGood: true,
  },
];

export function BentoAndWorkflowSection() {
  return (
    <>
      {/* 8-Card Bento Feature Grid */}
      <section className="relative py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#6D9EFD]">
              Engineered for Windows Creators
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Everything you need in one studio.
            </h2>
            <p className="mt-4 text-base text-slate-400 sm:text-lg">
              Native performance without cloud lock-in, subscriptions, or export watermarks.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {BENTO_FEATURES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="obsidian-card obsidian-card-hover flex flex-col justify-between rounded-2xl p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#6D9EFD]/25 bg-[#0052EE]/15 text-[#8BB4FF]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] font-medium text-slate-300">
                        {item.badge}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-lg font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3-Step Workflow Strip */}
      <section className="relative border-y border-white/[0.06] bg-[#08090d] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#6D9EFD]">
              3-Step Studio Flow
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              From raw screen to finished launch video.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {WORKFLOW_STEPS.map((item) => (
              <div
                key={item.step}
                className="obsidian-card relative rounded-2xl p-6 sm:p-7"
              >
                <div className="font-mono text-xs font-bold tracking-widest text-[#6D9EFD]">
                  STEP {item.step}
                </div>
                <h3 className="mt-3 font-display text-xl font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why DED Studio Comparison Card */}
      <section id="why-ded-studio" className="relative scroll-mt-20 py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#6D9EFD]">
              Why DED Studio?
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Free forever vs. monthly paywalls.
            </h2>
            <p className="mt-4 text-base text-slate-400">
              Studio-grade screen motion shouldn’t require a recurring seat tax or cloud account.
            </p>
          </div>

          <div className="obsidian-card mt-10 overflow-hidden rounded-3xl">
            <div className="grid grid-cols-1 border-b border-white/[0.08] bg-white/[0.025] px-5 py-4 text-xs font-semibold uppercase tracking-wider text-slate-400 sm:grid-cols-12 sm:px-7">
              <div className="sm:col-span-4">Capability</div>
              <div className="hidden text-[#8BB4FF] sm:col-span-4 sm:block">DED Studio v1.0.0</div>
              <div className="hidden text-slate-500 sm:col-span-4 sm:block">Paid Recorders</div>
            </div>
            <div className="divide-y divide-white/[0.06]">
              {COMPARISON_ROWS.map((row) => (
                <div
                  key={row.feature}
                  className="grid grid-cols-1 gap-3 px-5 py-4 sm:grid-cols-12 sm:items-center sm:px-7 sm:py-5"
                >
                  <div className="font-display text-sm font-semibold text-white sm:col-span-4 sm:text-base">
                    {row.feature}
                  </div>
                  <div className="flex items-start gap-2 text-sm text-emerald-300 sm:col-span-4">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{row.ded}</span>
                  </div>
                  <div className="flex items-start gap-2 text-sm text-slate-500 sm:col-span-4">
                    <XIcon className="mt-0.5 h-4 w-4 shrink-0 text-slate-600" />
                    <span>{row.paid}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Dual Download Hub Section */}
      <section id="download-hub" className="relative scroll-mt-20 py-12 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#6D9EFD]">
              Install on Windows 10 & 11
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Choose your preferred installer.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Microsoft Store Card */}
            <div className="obsidian-card obsidian-card-hover flex flex-col justify-between rounded-3xl p-6 sm:p-8">
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/12 bg-white/[0.06]">
                    <MicrosoftStoreIcon className="h-6 w-6 text-white" />
                  </div>
                  <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
                    Recommended for Most Users
                  </span>
                </div>
                <h3 className="mt-5 font-display text-2xl font-bold text-white">
                  Microsoft Store
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  Official signed MSIX package (<code className="font-mono text-slate-300">{SITE_CONFIG.msStoreProductId}</code>) by{" "}
                  {SITE_CONFIG.companyName}. Includes automatic Store updates and zero Windows
                  SmartScreen friction.
                </p>
                <ul className="mt-5 space-y-2 text-sm text-slate-300">
                  <li className="flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-[#6D9EFD]" />
                    Microsoft Partner Center verified publisher
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-[#6D9EFD]" />
                    Seamless background updates & clean uninstall
                  </li>
                </ul>
              </div>
              <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
                <a
                  href={SITE_CONFIG.msStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.07] px-5 py-3 text-sm font-semibold text-white transition-all hover:border-white/30 hover:bg-white/[0.12]"
                >
                  <MicrosoftStoreIcon className="h-4 w-4" />
                  <span>Open in Microsoft Store</span>
                </a>
              </div>
            </div>

            {/* Direct .exe Installer Card */}
            <div className="obsidian-card obsidian-card-hover relative flex flex-col justify-between overflow-hidden rounded-3xl border-[#0052EE]/35 p-6 sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#0052EE]/20 blur-3xl"
              />
              <div className="relative">
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0052EE] text-white shadow-[0_0_24px_rgba(0,82,238,0.45)]">
                    <HardDriveDownload className="h-6 w-6" />
                  </div>
                  <span className="rounded-full border border-[#6D9EFD]/30 bg-[#0052EE]/15 px-3 py-1 font-mono text-xs font-medium text-[#9CC0FF]">
                    v{SITE_CONFIG.version} · {SITE_CONFIG.exeSizeLabel}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-2xl font-bold text-white">
                  Direct Windows Installer (.exe)
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  Standalone x64 NSIS installer hosted directly on GitHub Releases for instant
                  offline deployment across Windows 10 & 11 machines.
                </p>
                <div className="mt-4 rounded-xl border border-white/10 bg-[#06070b] p-3">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                    SHA-256 Checksum ({SITE_CONFIG.exeFileName})
                  </div>
                  <div className="mt-1 truncate font-mono text-xs text-slate-300">
                    {SITE_CONFIG.exeSha256}
                  </div>
                </div>
              </div>
              <div className="relative mt-7 flex flex-col gap-2.5 sm:flex-row">
                <a
                  href={SITE_CONFIG.exeDownloadUrl}
                  className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#0052EE] px-5 py-3 text-sm font-semibold text-white shadow-[0_0_24px_rgba(0,82,238,0.45)] transition-all hover:bg-[#2B70FF]"
                >
                  <Download className="h-4 w-4" />
                  <span>Download .exe ({SITE_CONFIG.exeSizeLabel})</span>
                </a>
                <Link
                  href="/download"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm font-medium text-slate-200 transition-colors hover:bg-white/[0.08]"
                >
                  All Checksums
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function FinalCtaSection() {
  return (
    <section className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="obsidian-card relative overflow-hidden rounded-3xl px-6 py-12 text-center sm:px-12 sm:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 h-64 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0052EE]/25 blur-3xl"
          />
          <div className="relative flex flex-col items-center">
            <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl bg-white shadow-[0_8px_32px_rgba(0,82,238,0.38)] ring-2 ring-white/25">
              <img
                src="/brand/ded-studio-icon-192.png"
                alt="DED Studio Logo"
                className="h-full w-full object-contain"
                width={64}
                height={64}
              />
            </div>
            <h2 className="mt-6 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Ready to record something unforgettable?
            </h2>
            <p className="mt-4 max-w-xl text-base text-slate-300 sm:text-lg">
              Download DED Studio free for Windows 10 & 11 today. Zero watermarks, zero accounts,
              and 4K 60fps export included out of the box.
            </p>
            <div className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
              <a
                href={SITE_CONFIG.exeDownloadUrl}
                className="inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-2xl bg-[#0052EE] px-7 py-3.5 text-base font-semibold text-white shadow-[0_0_32px_rgba(0,82,238,0.5)] transition-all hover:bg-[#2B70FF] hover:shadow-[0_0_40px_rgba(43,112,255,0.65)] sm:w-auto"
              >
                <WindowsIcon className="h-4 w-4" />
                <span>Download for Windows (.exe)</span>
              </a>
              <a
                href={SITE_CONFIG.msStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-2xl border border-white/15 bg-white/[0.06] px-7 py-3.5 text-base font-medium text-white transition-all hover:border-white/30 hover:bg-white/[0.11] sm:w-auto"
              >
                <MicrosoftStoreIcon className="h-4 w-4" />
                <span>Get it on Microsoft Store</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
