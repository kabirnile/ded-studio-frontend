"use client";

import { useState } from "react";
import { Check, Copy, Download, ExternalLink, ShieldAlert, ShieldCheck, Terminal } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { GitHubIcon, MicrosoftStoreIcon, WindowsIcon } from "@/components/Icons";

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
    } catch {}
  };

  return (
    <div className="space-y-8">
      {/* Primary Dual Install Cards */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* Direct .exe */}
        <div className="obsidian-card relative overflow-hidden rounded-3xl border-[#0052EE]/40 p-6 sm:p-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-14 -top-14 h-48 w-48 rounded-full bg-[#0052EE]/20 blur-3xl"
          />
          <div className="relative space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#0052EE]/15 px-3 py-1 text-xs font-semibold text-[#8BB4FF] ring-1 ring-[#6D9EFD]/30">
                Direct Standalone Installer
              </span>
              <span className="font-mono text-xs text-slate-400">
                v{SITE_CONFIG.version} · {SITE_CONFIG.exeSizeLabel}
              </span>
            </div>
            <h2 className="font-display text-2xl font-bold text-white">
              Windows Installer (.exe)
            </h2>
            <p className="text-sm leading-relaxed text-slate-300">
              Native 64-bit NSIS installer for Windows 10 & 11. Ideal for offline workstations, IT
              deployments, or direct GitHub Release verification.
            </p>
            <div className="pt-2">
              <a
                href={SITE_CONFIG.exeDownloadUrl}
                className="inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-2xl bg-[#0052EE] px-6 py-3.5 text-base font-semibold text-white shadow-[0_0_28px_rgba(0,82,238,0.45)] transition-all hover:bg-[#2B70FF]"
              >
                <WindowsIcon className="h-4 w-4" />
                <span>Download {SITE_CONFIG.exeFileName}</span>
              </a>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-slate-400">
              <span>Architecture: Windows x64</span>
              <a
                href={SITE_CONFIG.appRepoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                <span>View Release Source</span>
              </a>
            </div>
          </div>
        </div>

        {/* Microsoft Store */}
        <div className="obsidian-card rounded-3xl p-6 sm:p-8">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">
                <ShieldCheck className="h-3.5 w-3.5" />
                Zero SmartScreen Prompts
              </span>
              <span className="font-mono text-xs text-slate-400">
                ID: {SITE_CONFIG.msStoreProductId}
              </span>
            </div>
            <h2 className="font-display text-2xl font-bold text-white">Microsoft Store</h2>
            <p className="text-sm leading-relaxed text-slate-300">
              Published officially by {SITE_CONFIG.companyName}. Installs cleanly via Windows Store
              with automatic delta updates and verified MSIX package signature.
            </p>
            <div className="grid grid-cols-1 gap-2.5 pt-2 sm:grid-cols-2">
              <a
                href={SITE_CONFIG.msStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/[0.07] px-5 py-3 text-sm font-semibold text-white transition-all hover:border-white/30 hover:bg-white/[0.12]"
              >
                <MicrosoftStoreIcon className="h-4 w-4" />
                <span>Store Web Page</span>
                <ExternalLink className="h-3.5 w-3.5 opacity-70" />
              </a>
              <a
                href={SITE_CONFIG.msStoreProtocol}
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-3 text-sm font-medium text-slate-200 transition-all hover:border-white/25 hover:bg-white/[0.09]"
              >
                <Download className="h-4 w-4" />
                <span>Launch Store App</span>
              </a>
            </div>
            <p className="pt-1 text-xs text-slate-400">
              Signed Publisher: CN=9D972198-95AE-4545-A595-3912C809DF15 ({SITE_CONFIG.companyName})
            </p>
          </div>
        </div>
      </div>

      {/* SHA-256 Verification Section */}
      <div id="checksums" className="obsidian-card scroll-mt-24 rounded-3xl p-6 sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="font-display text-xl font-bold text-white">
              Verify Installer Integrity (SHA-256)
            </h3>
            <p className="mt-1 text-sm text-slate-400">
              Confirm your downloaded binary matches the exact cryptographic hash built on December
              10, 2026.
            </p>
          </div>
          <a
            href={SITE_CONFIG.sha256SumsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-4 py-2 text-xs font-medium text-slate-200 hover:bg-white/[0.08]"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download SHA256SUMS.txt</span>
          </a>
        </div>

        <div className="mt-6 space-y-4">
          <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-[#06070b] p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <div className="text-xs font-medium text-slate-400">{SITE_CONFIG.exeFileName}</div>
              <div className="mt-1 break-all font-mono text-xs text-emerald-300 sm:text-sm">
                {SITE_CONFIG.exeSha256}
              </div>
            </div>
            <button
              type="button"
              onClick={() => copy(SITE_CONFIG.exeSha256, "hash")}
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.05] px-4 text-xs font-semibold text-white hover:bg-white/[0.1]"
            >
              {copiedHash ? (
                <>
                  <Check className="h-4 w-4 text-emerald-400" />
                  <span>Copied Hash</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  <span>Copy SHA-256</span>
                </>
              )}
            </button>
          </div>

          <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-[#06070b] p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-3">
              <Terminal className="h-4 w-4 shrink-0 text-[#6D9EFD]" />
              <code className="truncate font-mono text-xs text-slate-300 sm:text-sm">
                {psCommand}
              </code>
            </div>
            <button
              type="button"
              onClick={() => copy(psCommand, "ps")}
              className="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.05] px-3.5 text-xs font-medium text-slate-200 hover:bg-white/[0.1]"
            >
              {copiedPs ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span>Copied Command</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy PowerShell</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* System Requirements + SmartScreen Guide */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="obsidian-card rounded-3xl p-6 sm:p-7">
          <h3 className="font-display text-lg font-bold text-white">System Requirements</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
            <li>• OS: Windows 10 (1903+) or Windows 11 (64-bit x64)</li>
            <li>• Capture API: Windows Graphics Capture (built into Windows)</li>
            <li>• RAM: 8 GB minimum (16 GB recommended for 4K 60fps export)</li>
            <li>• Storage: ~700 MB free space + workspace for recordings</li>
            <li>• GPU: Hardware H.264/HEVC acceleration supported when available</li>
          </ul>
        </div>

        <div className="obsidian-card rounded-3xl p-6 sm:p-7">
          <div className="flex items-center gap-2 text-amber-300">
            <ShieldAlert className="h-5 w-5" />
            <h3 className="font-display text-lg font-bold text-white">
              SmartScreen Note for .exe Installer
            </h3>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            Because the standalone GitHub Release <code className="font-mono">.exe</code> is
            community-distributed without an EV code-signing fee, Windows Defender SmartScreen may
            show an “Unknown publisher” prompt on first launch. Click{" "}
            <strong className="text-white">More info → Run anyway</strong> after verifying the
            SHA-256 checksum above—or install via the{" "}
            <a
              href={SITE_CONFIG.msStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#8BB4FF] underline underline-offset-4 hover:text-white"
            >
              Microsoft Store
            </a>{" "}
            for zero SmartScreen warnings.
          </p>
        </div>
      </div>
    </div>
  );
}
