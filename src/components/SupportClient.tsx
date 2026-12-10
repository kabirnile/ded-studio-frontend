"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown, Copy, ExternalLink, Mail, Send } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { GitHubIcon, XSocialIcon } from "@/components/Icons";
import { AppleButton } from "@/components/ui/AppleButton";
import { CinematicBlurSection } from "@/components/motion/CinematicBlurSection";
import { cn } from "@/lib/utils";

const TROUBLESHOOTING_GUIDES = [
  {
    title: "Recording Window / Screen Source Selection",
    body: "DED Studio uses native Windows Graphics Capture (wgc-capture). If a protected DRM browser tab renders black during capture, disable hardware-protected media playback or capture the full display monitor directly.",
  },
  {
    title: "Microphone & System Audio Synchronization",
    body: "Ensure your default Windows playback and microphone sample rates match (48 kHz recommended) in Windows Sound Settings. Both audio streams write locally to separate tracks inside your .deducia project.",
  },
  {
    title: "SmartScreen Warning on Standalone .exe",
    body: "Verify the SHA-256 hash on /download against SHA256SUMS.txt, then click More info → Run anyway. Alternatively, install from the Microsoft Store (9P8V09H9G2SJ) with zero prompts.",
  },
  {
    title: "Recovering & Opening .deducia Projects",
    body: "Every project saves locally to disk as a portable .deducia workspace. Double-click any .deducia file in File Explorer or choose Open Project inside DED Studio to restore trims, zooms, and overlays.",
  },
] as const;

export function SupportClient() {
  const [openGuide, setOpenGuide] = useState<number | null>(0);
  const [windowsVersion, setWindowsVersion] = useState("Windows 11 23H2 / 24H2 (x64)");
  const [installMethod, setInstallMethod] = useState("Direct Installer (.exe)");
  const [summary, setSummary] = useState("");
  const [steps, setSteps] = useState("");
  const [copied, setCopied] = useState(false);

  const issueBody = useMemo(() => {
    return [
      `DED Studio Version: v${SITE_CONFIG.version}`,
      `Install Channel: ${installMethod}`,
      `OS Environment: ${windowsVersion}`,
      "",
      "Issue Summary:",
      summary.trim() || "(Describe what happened)",
      "",
      "Steps to Reproduce:",
      steps.trim() || "1. Open DED Studio\n2. Select display/window\n3. ...",
    ].join("\n");
  }, [installMethod, windowsVersion, summary, steps]);

  const mailtoComposeUrl = useMemo(() => {
    const subject = summary.trim()
      ? `DED Studio Support: ${summary.trim().slice(0, 72)}`
      : `DED Studio v${SITE_CONFIG.version} Support`;
    const params = new URLSearchParams({
      subject,
      body: issueBody,
    });
    return `${SITE_CONFIG.mailtoUrl}?${params.toString()}`;
  }, [issueBody, summary]);

  const githubIssueUrl = useMemo(() => {
    const params = new URLSearchParams({
      title: summary.trim() ? `[Support] ${summary.trim().slice(0, 72)}` : "[Bug / Question] DED Studio",
      body: issueBody,
    });
    return `${SITE_CONFIG.issuesUrl}/new?${params.toString()}`;
  }, [issueBody, summary]);

  const copyReport = async () => {
    try {
      await navigator.clipboard.writeText(issueBody);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div className="space-y-12">
      {/* Direct Support Channels */}
      <CinematicBlurSection plateau={[0.12, 0.88]} className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <a
          href={`${SITE_CONFIG.mailtoUrl}?subject=DED%20Studio%20Support`}
          className="flex flex-col justify-between rounded-[24px] border border-white/[0.08] bg-[#111113] p-6 transition-colors duration-200 hover:border-white/[0.18]"
        >
          <div>
            <Mail className="h-[19px] w-[19px] text-[#D1D1D6]" />
            <h2 className="mt-4 font-sans text-[17px] font-medium text-[#F5F5F7]">Email Support</h2>
            <p className="mt-1.5 text-[14px] leading-[1.55] text-[#86868B]">
              Direct licensing, Store installation, or bug inquiries straight to {SITE_CONFIG.founderName}.
            </p>
          </div>
          <span className="mt-5 inline-flex items-center gap-1.5 font-mono text-[12px] text-[#D1D1D6]">
            {SITE_CONFIG.supportEmail}
          </span>
        </a>

        <a
          href={SITE_CONFIG.issuesUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col justify-between rounded-[24px] border border-white/[0.08] bg-[#111113] p-6 transition-colors duration-200 hover:border-white/[0.18]"
        >
          <div>
            <GitHubIcon className="h-[19px] w-[19px] text-[#D1D1D6]" />
            <h2 className="mt-4 font-sans text-[17px] font-medium text-[#F5F5F7]">GitHub Issues</h2>
            <p className="mt-1.5 text-[14px] leading-[1.55] text-[#86868B]">
              File bug reports, hardware capture logs, or public feature requests.
            </p>
          </div>
          <span className="mt-5 inline-flex items-center gap-1.5 text-[12px] text-[#D1D1D6]">
            <span>kabirnile/ded-studio</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </span>
        </a>

        <a
          href={SITE_CONFIG.xUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col justify-between rounded-[24px] border border-white/[0.08] bg-[#111113] p-6 transition-colors duration-200 hover:border-white/[0.18]"
        >
          <div>
            <XSocialIcon className="h-[18px] w-[18px] text-[#D1D1D6]" />
            <h2 className="mt-4 font-sans text-[17px] font-medium text-[#F5F5F7]">
              Direct on X ({SITE_CONFIG.xHandle})
            </h2>
            <p className="mt-1.5 text-[14px] leading-[1.55] text-[#86868B]">
              Follow release updates, demo tips, or send quick feedback on X.
            </p>
          </div>
          <span className="mt-5 inline-flex items-center gap-1.5 text-[12px] text-[#D1D1D6]">
            <span>Message {SITE_CONFIG.xHandle}</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </span>
        </a>
      </CinematicBlurSection>

      {/* Hairline Troubleshooting Accordion */}
      <CinematicBlurSection plateau={[0.12, 0.88]} className="rounded-[28px] border border-white/[0.08] bg-[#0D0D0F] p-7 sm:p-9">
        <h2 className="font-display text-[26px] font-semibold tracking-[-0.02em] text-[#F5F5F7]">
          Troubleshooting guides
        </h2>

        <div className="mt-6 border-b border-white/[0.08]">
          {TROUBLESHOOTING_GUIDES.map((guide, idx) => {
            const isOpen = openGuide === idx;
            return (
              <div key={guide.title} className="border-t border-white/[0.08]">
                <button
                  type="button"
                  onClick={() => setOpenGuide(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex min-h-[56px] w-full items-center justify-between gap-4 py-4 text-left"
                >
                  <span className="font-sans text-[15px] font-medium text-[#F5F5F7] sm:text-[16px]">
                    {guide.title}
                  </span>
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 shrink-0 text-[#86868B] transition-transform duration-300",
                      isOpen ? "rotate-180 text-[#F5F5F7]" : ""
                    )}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0, filter: "blur(6px)" }}
                      animate={{ height: "auto", opacity: 1, filter: "blur(0px)" }}
                      exit={{ height: 0, opacity: 0, filter: "blur(6px)" }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-4 pr-6 text-[14px] leading-[1.6] text-[#86868B]">
                        {guide.body}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </CinematicBlurSection>

      {/* Structured Support Email & Issue Composer */}
      <CinematicBlurSection plateau={[0.12, 0.88]} className="rounded-[28px] border border-white/[0.08] bg-[#111113] p-7 sm:p-9">
        <h2 className="font-display text-[26px] font-semibold tracking-[-0.02em] text-[#F5F5F7]">
          Compose support report
        </h2>
        <p className="mt-1.5 text-[14px] text-[#86868B]">
          Send a structured diagnostic note straight to{" "}
          <span className="font-mono text-[#D1D1D6]">{SITE_CONFIG.supportEmail}</span> or open a
          pre-filled GitHub issue.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-[12px] font-medium text-[#D1D1D6]">
              Windows Version
            </label>
            <input
              type="text"
              value={windowsVersion}
              onChange={(e) => setWindowsVersion(e.target.value)}
              className="h-11 w-full rounded-xl border border-white/[0.1] bg-[#0A0A0B] px-3.5 text-[14px] text-[#F5F5F7] focus:border-white/35 focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-[12px] font-medium text-[#D1D1D6]">
              Install Channel
            </label>
            <select
              value={installMethod}
              onChange={(e) => setInstallMethod(e.target.value)}
              className="h-11 w-full rounded-xl border border-white/[0.1] bg-[#0A0A0B] px-3.5 text-[14px] text-[#F5F5F7] focus:border-white/35 focus:outline-none"
            >
              <option value="Direct Installer (.exe)">Direct Installer (.exe)</option>
              <option value="Microsoft Store (MSIX)">Microsoft Store (MSIX)</option>
              <option value="Built from GitHub Source">Built from GitHub Source</option>
            </select>
          </div>
        </div>

        <div className="mt-4 space-y-4">
          <div>
            <label className="mb-1.5 block text-[12px] font-medium text-[#D1D1D6]">
              Short Summary
            </label>
            <input
              type="text"
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="e.g., 4K MP4 export stops at 85% with NVIDIA encoder"
              className="h-11 w-full rounded-xl border border-white/[0.1] bg-[#0A0A0B] px-3.5 text-[14px] text-[#F5F5F7] placeholder:text-[#5C5C61] focus:border-white/35 focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-[12px] font-medium text-[#D1D1D6]">
              Steps to Reproduce
            </label>
            <textarea
              rows={4}
              value={steps}
              onChange={(e) => setSteps(e.target.value)}
              placeholder={"1. Open DED Studio\n2. Select window...\n3. Click Export MP4..."}
              className="w-full rounded-xl border border-white/[0.1] bg-[#0A0A0B] p-3.5 text-[14px] text-[#F5F5F7] placeholder:text-[#5C5C61] focus:border-white/35 focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <AppleButton variant="solid-dark" size="md" href={mailtoComposeUrl}>
            <Mail className="h-4 w-4 shrink-0" />
            <span>Email {SITE_CONFIG.supportEmail}</span>
          </AppleButton>
          <AppleButton variant="quiet-dark" size="md" href={githubIssueUrl} external>
            <Send className="h-3.5 w-3.5 shrink-0" />
            <span>Open GitHub Issue</span>
          </AppleButton>
          <AppleButton variant="quiet-dark" size="md" onClick={copyReport}>
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 shrink-0" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 shrink-0" />
                <span>Copy Report</span>
              </>
            )}
          </AppleButton>
        </div>
      </CinematicBlurSection>
    </div>
  );
}
