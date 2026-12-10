"use client";

import { useState } from "react";
import { Check, Copy, Download, ExternalLink, ShieldAlert, ShieldCheck, Terminal } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { GitHubIcon, MicrosoftStoreIcon, WindowsIcon } from "@/components/Icons";
import { AppleButton } from "@/components/ui/AppleButton";
import { CinematicBlurSection } from "@/components/motion/CinematicBlurSection";

export function DownloadClient() {
  const [copiedHash, setCopiedHash] = useState(false);
  const [copiedPs, setCopiedPs] = useState(false);

  const psCommand = `Get-FileHash .\\${SITE_CONFIG.exeFileName} -Algorithm SHA256`;

  const copy = async (text: string, which: "hash" | "ps") => {
    try {
      await navigator.clipboard.writeText(text);
      if (which === "hash") {
        setCopiedHash(true);
        setTimeout(() => setCopiedHash(false), 2000);
      } else {
        setCopiedPs(true);
        setTimeout(() => setCopiedPs(false), 2000);
      }
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div className="space-y-8">
      {/* Primary Dual Install Cards */}
      <CinematicBlurSection plateau={[0.12, 0.88]} className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* Direct .exe */}
        <div className="flex flex-col justify-between rounded-[28px] border border-white/[0.08] bg-[#111113] p-7 sm:p-9">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2 text-[12px] text-[#5C5C61]">
              <span>Direct Standalone Installer</span>
              <span className="font-mono">
                v{SITE_CONFIG.version} · {SITE_CONFIG.exeSizeLabel}
              </span>
            </div>
            <h2 className="font-display text-[26px] font-semibold tracking-[-0.02em] text-[#F5F5F7]">
              Windows Installer (.exe)
            </h2>
            <p className="text-[14px] leading-[1.6] text-[#86868B]">
              Native 64-bit NSIS installer for Windows 10 &amp; 11. Ideal for offline
              workstations, IT deployments, or direct GitHub Release verification.
            </p>
          </div>

          <div className="mt-7 space-y-4">
            <AppleButton
              variant="solid-dark"
              size="md"
              href={SITE_CONFIG.exeDownloadUrl}
              className="w-full"
            >
              <WindowsIcon className="h-3.5 w-3.5 shrink-0" />
              <span>Download {SITE_CONFIG.exeFileName}</span>
            </AppleButton>

            <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#5C5C61]">
              <span>Windows x64</span>
              <a
                href={SITE_CONFIG.appRepoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#86868B] transition-colors hover:text-[#F5F5F7]"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                <span>Release Source</span>
              </a>
            </div>
          </div>
        </div>

        {/* Microsoft Store */}
        <div className="flex flex-col justify-between rounded-[28px] border border-white/[0.08] bg-[#111113] p-7 sm:p-9">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2 text-[12px] text-[#5C5C61]">
              <span className="inline-flex items-center gap-1.5 text-[#86868B]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#D1D1D6]" />
                Zero SmartScreen Prompts
              </span>
              <span className="font-mono">{SITE_CONFIG.msStoreProductId}</span>
            </div>
            <h2 className="font-display text-[26px] font-semibold tracking-[-0.02em] text-[#F5F5F7]">
              Microsoft Store
            </h2>
            <p className="text-[14px] leading-[1.6] text-[#86868B]">
              Published officially by {SITE_CONFIG.companyName}. Installs cleanly via Windows Store
              with automatic delta updates and verified MSIX package signature.
            </p>
          </div>

          <div className="mt-7 space-y-4">
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <AppleButton
                variant="solid-dark"
                size="md"
                href={SITE_CONFIG.msStoreUrl}
                external
                className="w-full"
              >
                <MicrosoftStoreIcon className="h-4 w-4 shrink-0" />
                <span>Store Web</span>
                <ExternalLink className="h-3 w-3 opacity-60" />
              </AppleButton>
              <AppleButton
                variant="quiet-dark"
                size="md"
                href={SITE_CONFIG.msStoreProtocol}
                className="w-full"
              >
                <Download className="h-3.5 w-3.5 shrink-0" />
                <span>Open Store App</span>
              </AppleButton>
            </div>
            <p className="text-[12px] text-[#5C5C61]">
              Signed Publisher: CN=9D972198-95AE-4545-A595-3912C809DF15 ({SITE_CONFIG.companyName})
            </p>
          </div>
        </div>
      </CinematicBlurSection>

      {/* SHA-256 Verification Section */}
      <CinematicBlurSection
        id="checksums"
        plateau={[0.12, 0.88]}
        className="scroll-mt-24 rounded-[28px] border border-white/[0.08] bg-[#111113] p-7 sm:p-9"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="font-display text-[22px] font-semibold tracking-[-0.02em] text-[#F5F5F7]">
              Verify Installer Integrity (SHA-256)
            </h3>
            <p className="mt-1 text-[14px] text-[#86868B]">
              Confirm your downloaded binary matches the exact cryptographic hash built on{" "}
              {SITE_CONFIG.effectiveDate}.
            </p>
          </div>
          <AppleButton variant="quiet-dark" size="sm" href={SITE_CONFIG.sha256SumsUrl} external>
            <Download className="h-3.5 w-3.5 shrink-0" />
            <span>SHA256SUMS.txt</span>
          </AppleButton>
        </div>

        <div className="mt-6 space-y-3">
          <div className="flex flex-col gap-3 rounded-2xl border border-white/[0.07] bg-[#0A0A0B] p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <div className="text-[11px] text-[#5C5C61]">{SITE_CONFIG.exeFileName}</div>
              <div className="mt-1 break-all font-mono text-[12px] text-[#D1D1D6] sm:text-[13px]">
                {SITE_CONFIG.exeSha256}
              </div>
            </div>
            <button
              type="button"
              onClick={() => copy(SITE_CONFIG.exeSha256, "hash")}
              className="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-1.5 rounded-full border border-white/[0.12] bg-[#141416] px-4 text-[12px] font-medium text-[#F5F5F7] transition-colors hover:border-white/[0.26] hover:bg-[#1E1E22]"
            >
              {copiedHash ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy Hash</span>
                </>
              )}
            </button>
          </div>

          <div className="flex flex-col gap-3 rounded-2xl border border-white/[0.07] bg-[#0A0A0B] p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-3">
              <Terminal className="h-4 w-4 shrink-0 text-[#86868B]" />
              <code className="truncate font-mono text-[12px] text-[#D1D1D6] sm:text-[13px]">
                {psCommand}
              </code>
            </div>
            <button
              type="button"
              onClick={() => copy(psCommand, "ps")}
              className="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-1.5 rounded-full border border-white/[0.12] bg-[#141416] px-4 text-[12px] font-medium text-[#F5F5F7] transition-colors hover:border-white/[0.26] hover:bg-[#1E1E22]"
            >
              {copiedPs ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy Command</span>
                </>
              )}
            </button>
          </div>
        </div>
      </CinematicBlurSection>

      {/* System Requirements + SmartScreen Guide */}
      <CinematicBlurSection plateau={[0.12, 0.88]} className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded-[28px] border border-white/[0.08] bg-[#0D0D0F] p-7">
          <h3 className="font-sans text-[17px] font-medium text-[#F5F5F7]">System Requirements</h3>
          <dl className="mt-4 divide-y divide-white/[0.06] text-[13px]">
            <div className="flex justify-between gap-4 py-2.5">
              <dt className="text-[#5C5C61]">Operating System</dt>
              <dd className="text-right text-[#D1D1D6]">Windows 10 (1903+) or 11 (x64)</dd>
            </div>
            <div className="flex justify-between gap-4 py-2.5">
              <dt className="text-[#5C5C61]">Capture Pipeline</dt>
              <dd className="text-right text-[#D1D1D6]">Windows Graphics Capture</dd>
            </div>
            <div className="flex justify-between gap-4 py-2.5">
              <dt className="text-[#5C5C61]">Memory (RAM)</dt>
              <dd className="text-right text-[#D1D1D6]">8 GB min (16 GB for 4K 60fps)</dd>
            </div>
            <div className="flex justify-between gap-4 py-2.5">
              <dt className="text-[#5C5C61]">Storage</dt>
              <dd className="text-right text-[#D1D1D6]">~700 MB + workspace</dd>
            </div>
            <div className="flex justify-between gap-4 py-2.5">
              <dt className="text-[#5C5C61]">Encoding</dt>
              <dd className="text-right text-[#D1D1D6]">Hardware H.264 / HEVC</dd>
            </div>
          </dl>
        </div>

        <div className="rounded-[28px] border border-white/[0.08] bg-[#0D0D0F] p-7">
          <div className="flex items-center gap-2.5">
            <ShieldAlert className="h-[18px] w-[18px] text-[#D1D1D6]" />
            <h3 className="font-sans text-[17px] font-medium text-[#F5F5F7]">
              SmartScreen Note for .exe Installer
            </h3>
          </div>
          <p className="mt-4 text-[14px] leading-[1.65] text-[#86868B]">
            Because the standalone GitHub Release <code className="font-mono text-[#D1D1D6]">.exe</code>{" "}
            is distributed freely without an annual EV code-signing fee, Windows Defender
            SmartScreen may show an “Unknown publisher” prompt on first launch. Click{" "}
            <strong className="font-medium text-[#F5F5F7]">More info → Run anyway</strong> after
            verifying the SHA-256 checksum above—or install via the{" "}
            <a
              href={SITE_CONFIG.msStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#D1D1D6] underline decoration-white/25 underline-offset-4 hover:text-white"
            >
              Microsoft Store
            </a>{" "}
            for zero SmartScreen prompts.
          </p>
        </div>
      </CinematicBlurSection>
    </div>
  );
}
