"use client";

import { useMemo, useState } from "react";
import { Check, Copy, ExternalLink, LifeBuoy, Mail, Send } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { GitHubIcon, XSocialIcon } from "@/components/Icons";

const TROUBLESHOOTING_GUIDES = [
  {
    title: "1. Recording Window / Screen Source Selection",
    body: "DED Studio uses native Windows Graphics Capture (wgc-capture). If a browser or protected DRM window renders black during capture, disable hardware-protected media playback or capture the full monitor directly.",
  },
  {
    title: "2. Microphone & System Audio Sync",
    body: "Ensure your default Windows playback and microphone sample rates match (48 kHz recommended) in Windows Sound Settings. Both streams record locally to separate tracks inside your .deducia project.",
  },
  {
    title: "3. SmartScreen Warning on Standalone .exe",
    body: "Verify the SHA-256 hash on /download against SHA256SUMS.txt, then click More info → Run anyway. Alternatively, install from the Microsoft Store (9P8V09H9G2SJ) with zero prompts.",
  },
  {
    title: "4. Recovering & Opening .deducia Projects",
    body: "Every project saves locally to disk as a .deducia workspace. Double-click any .deducia file in File Explorer or use Open Project inside DED Studio to restore trims, zooms, and overlays.",
  },
];

export function SupportClient() {
  const [windowsVersion, setWindowsVersion] = useState("Windows 11 23H2 / 24H2 (x64)");
  const [installMethod, setInstallMethod] = useState("Direct Installer (.exe)");
  const [summary, setSummary] = useState("");
  const [steps, setSteps] = useState("");
  const [copied, setCopied] = useState(false);

  const issueBody = useMemo(() => {
    return [
      `**DED Studio Version:** v${SITE_CONFIG.version}`,
      `**Install Channel:** ${installMethod}`,
      `**OS Environment:** ${windowsVersion}`,
      "",
      "**Issue Summary:**",
      summary.trim() || "(Describe what happened)",
      "",
      "**Steps to Reproduce:**",
      steps.trim() || "1. Open DED Studio\n2. Select display/window\n3. ...",
    ].join("\n");
  }, [installMethod, windowsVersion, summary, steps]);

  const githubIssueUrl = useMemo(() => {
    const params = new URLSearchParams({
      title: summary.trim() ? `[Support] ${summary.trim().slice(0, 72)}` : "[Bug / Question] DED Studio v1.0.0",
      body: issueBody,
    });
    return `${SITE_CONFIG.issuesUrl}/new?${params.toString()}`;
  }, [issueBody, summary]);

  const copyReport = async () => {
    try {
      await navigator.clipboard.writeText(issueBody);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {}
  };

  return (
    <div className="space-y-10">
      {/* Direct Support Channels */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <a
          href={SITE_CONFIG.issuesUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="obsidian-card obsidian-card-hover flex flex-col justify-between rounded-2xl p-6"
        >
          <div>
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/[0.06] text-white">
              <GitHubIcon className="h-5 w-5" />
            </div>
            <h2 className="mt-4 font-display text-lg font-bold text-white">GitHub Issues</h2>
            <p className="mt-1.5 text-sm text-slate-400">
              File bug reports, hardware capture logs, or feature requests publicly.
            </p>
          </div>
          <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#8BB4FF]">
            Open kabirnile/ded-studio <ExternalLink className="h-3.5 w-3.5" />
          </span>
        </a>

        <a
          href={SITE_CONFIG.xUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="obsidian-card obsidian-card-hover flex flex-col justify-between rounded-2xl p-6"
        >
          <div>
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/[0.06] text-white">
              <XSocialIcon className="h-5 w-5" />
            </div>
            <h2 className="mt-4 font-display text-lg font-bold text-white">
              Direct on X ({SITE_CONFIG.xHandle})
            </h2>
            <p className="mt-1.5 text-sm text-slate-400">
              Follow product updates, demo tips, or send quick feedback straight to {SITE_CONFIG.founderName}.
            </p>
          </div>
          <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#8BB4FF]">
            Message on X <ExternalLink className="h-3.5 w-3.5" />
          </span>
        </a>

        <a
          href={`mailto:${SITE_CONFIG.supportEmail}?subject=DED%20Studio%20v1.0.0%20Support`}
          className="obsidian-card obsidian-card-hover flex flex-col justify-between rounded-2xl p-6"
        >
          <div>
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/[0.06] text-white">
              <Mail className="h-5 w-5" />
            </div>
            <h2 className="mt-4 font-display text-lg font-bold text-white">Email Support</h2>
            <p className="mt-1.5 text-sm text-slate-400">
              Need direct licensing, Store, or enterprise installation help? Write to our founder directly.
            </p>
          </div>
          <span className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#8BB4FF]">
            {SITE_CONFIG.supportEmail}
          </span>
        </a>
      </div>

      {/* Troubleshooting Guides */}
      <div className="obsidian-card rounded-3xl p-6 sm:p-8">
        <div className="flex items-center gap-2.5">
          <LifeBuoy className="h-5 w-5 text-[#6D9EFD]" />
          <h2 className="font-display text-2xl font-bold text-white">Troubleshooting Guides</h2>
        </div>
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
          {TROUBLESHOOTING_GUIDES.map((guide) => (
            <div
              key={guide.title}
              className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5"
            >
              <h3 className="font-display text-base font-bold text-white">{guide.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{guide.body}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Issue Report Builder */}
      <div className="obsidian-card rounded-3xl p-6 sm:p-8">
        <h2 className="font-display text-2xl font-bold text-white">Issue Report Builder</h2>
        <p className="mt-2 text-sm text-slate-400">
          Generate a clean diagnostic report to paste into GitHub Issues or send via email.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Windows Version
            </label>
            <input
              type="text"
              value={windowsVersion}
              onChange={(e) => setWindowsVersion(e.target.value)}
              className="h-11 w-full rounded-xl border border-white/12 bg-white/[0.04] px-3.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#0052EE]"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Install Channel
            </label>
            <select
              value={installMethod}
              onChange={(e) => setInstallMethod(e.target.value)}
              className="h-11 w-full rounded-xl border border-white/12 bg-[#0c0e16] px-3.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#0052EE]"
            >
              <option value="Direct Installer (.exe)">Direct Installer (.exe)</option>
              <option value="Microsoft Store (MSIX)">Microsoft Store (MSIX)</option>
              <option value="Built from GitHub Source">Built from GitHub Source</option>
            </select>
          </div>
        </div>

        <div className="mt-4 space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Short Summary
            </label>
            <input
              type="text"
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="e.g., 4K MP4 export stops at 85% with NVIDIA encoder"
              className="h-11 w-full rounded-xl border border-white/12 bg-white/[0.04] px-3.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#0052EE]"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Steps to Reproduce
            </label>
            <textarea
              rows={4}
              value={steps}
              onChange={(e) => setSteps(e.target.value)}
              placeholder="1. Open DED Studio&#10;2. Select window...&#10;3. Click Export MP4..."
              className="w-full rounded-xl border border-white/12 bg-white/[0.04] p-3.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#0052EE]"
            />
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <a
            href={githubIssueUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#0052EE] px-5 py-3 text-sm font-semibold text-white shadow-[0_0_24px_rgba(0,82,238,0.4)] hover:bg-[#2B70FF]"
          >
            <Send className="h-4 w-4" />
            <span>Open Pre-Filled GitHub Issue</span>
          </a>
          <button
            type="button"
            onClick={copyReport}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/[0.05] px-5 py-3 text-sm font-medium text-slate-200 hover:bg-white/[0.1]"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-emerald-400" />
                <span>Copied Markdown Report!</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                <span>Copy Markdown Report</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
