"use client";

import { useMemo, useState } from "react";
import QRCode from "qrcode";
import { Check, Copy, Heart, ShieldCheck, Smartphone, Sparkles } from "lucide-react";
import { SITE_CONFIG, buildUpiUri } from "@/config/site";
import { GitHubIcon, XSocialIcon } from "@/components/Icons";
import { cn } from "@/lib/utils";

const UPI_APPS = ["GPay", "PhonePe", "Paytm", "BHIM UPI"] as const;

function VectorQrCode({ value }: { value: string }) {
  const qr = useMemo(() => {
    const data = QRCode.create(value, { errorCorrectionLevel: "M" });
    const size = data.modules.size;
    const cells: Array<{ x: number; y: number }> = [];
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        if (data.modules.get(x, y)) {
          cells.push({ x, y });
        }
      }
    }
    return { size, cells };
  }, [value]);

  const quiet = 2;
  const total = qr.size + quiet * 2;

  return (
    <svg
      viewBox={`0 0 ${total} ${total}`}
      role="img"
      aria-label={`UPI QR code for ${SITE_CONFIG.upiPhone}`}
      className="h-44 w-44 sm:h-48 sm:w-48"
      shapeRendering="crispEdges"
    >
      <rect width={total} height={total} fill="#FFFFFF" />
      {qr.cells.map((cell) => (
        <rect
          key={`${cell.x}-${cell.y}`}
          x={cell.x + quiet}
          y={cell.y + quiet}
          width={1}
          height={1}
          fill="#050507"
        />
      ))}
    </svg>
  );
}

interface UpiDonationSectionProps {
  id?: string;
  hideFounderCard?: boolean;
  standaloneHeader?: boolean;
}

export function UpiDonationSection({
  id = "donate",
  hideFounderCard = false,
  standaloneHeader = false,
}: UpiDonationSectionProps) {
  const [selectedPreset, setSelectedPreset] = useState<number | "custom">(
    SITE_CONFIG.defaultDonationInr
  );
  const [customValue, setCustomValue] = useState<string>("50");
  const [copiedField, setCopiedField] = useState<"phone" | "upi" | null>(null);

  const amount = useMemo(() => {
    if (selectedPreset !== "custom") return selectedPreset;
    const parsed = Number.parseInt(customValue, 10);
    if (!Number.isFinite(parsed) || parsed < 1) return SITE_CONFIG.defaultDonationInr;
    return Math.min(parsed, 100000);
  }, [selectedPreset, customValue]);

  const upiUri = useMemo(() => buildUpiUri(amount), [amount]);

  const copyText = async (text: string, field: "phone" | "upi") => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2200);
    } catch {
      // Fallback ignored gracefully if clipboard API unavailable
    }
  };

  return (
    <section id={id} className="relative scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {!standaloneHeader && (
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#6D9EFD]/25 bg-[#0052EE]/10 px-3.5 py-1 text-xs font-medium text-[#8BB4FF]">
              <Heart className="h-3.5 w-3.5 fill-[#6D9EFD]/40 text-[#6D9EFD]" />
              Built independently · Free forever
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Meet the founder & support DED Studio
            </h2>
            <p className="mt-4 text-base text-slate-400 sm:text-lg">
              DED Studio ships 100% free with zero subscriptions or watermarks. If it saves you
              time, chip in ₹50 via UPI to fuel future Windows features.
            </p>
          </div>
        )}

        <div
          className={cn(
            "obsidian-card relative overflow-hidden rounded-3xl p-6 sm:p-8 lg:p-10",
            hideFounderCard ? "mx-auto max-w-2xl" : ""
          )}
        >
          {/* Ambient corner cobalt glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#0052EE]/15 blur-3xl"
          />

          <div
            className={cn(
              "relative grid gap-8 lg:gap-12",
              hideFounderCard ? "grid-cols-1" : "grid-cols-1 lg:grid-cols-12 lg:items-center"
            )}
          >
            {/* Left Column: Founder Spotlight */}
            {!hideFounderCard && (
              <div className="space-y-6 lg:col-span-6">
                <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
                  <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl border border-white/15 bg-[#12141e] shadow-[0_8px_30px_rgba(0,82,238,0.28)] ring-2 ring-[#6D9EFD]/30 sm:h-28 sm:w-28">
                    <img
                      src="/images/founder-kabir.webp"
                      alt="Kabir Hussain — Founder & CEO, Deducia, Inc."
                      className="h-full w-full object-cover object-top"
                      width={112}
                      height={112}
                    />
                  </div>
                  <div>
                    <div className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[11px] font-medium text-[#8BB4FF]">
                      <Sparkles className="h-3 w-3" />
                      Founder & Lead Engineer
                    </div>
                    <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-white">
                      {SITE_CONFIG.founderName}
                    </h3>
                    <p className="text-sm text-slate-400">{SITE_CONFIG.founderTitle}</p>
                  </div>
                </div>

                <blockquote className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-5 text-sm leading-relaxed text-slate-300 sm:text-base">
                  “Creators on Windows deserve the same buttery zoom transitions, smooth cursor
                  glides, and effortless recording studio feel without paying ₹2,500 every month or
                  losing privacy to the cloud. Every line of DED Studio is crafted for local-first
                  speed—and your ₹50 UPI tip keeps independent development moving fast.”
                </blockquote>

                <div className="flex flex-wrap gap-3">
                  <a
                    href={SITE_CONFIG.xUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-slate-200 transition-all hover:border-white/25 hover:bg-white/[0.08] hover:text-white"
                  >
                    <XSocialIcon className="h-4 w-4" />
                    <span>Follow on X ({SITE_CONFIG.xHandle})</span>
                  </a>
                  <a
                    href={SITE_CONFIG.appRepoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-slate-200 transition-all hover:border-white/25 hover:bg-white/[0.08] hover:text-white"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    <span>Star on GitHub</span>
                  </a>
                </div>
              </div>
            )}

            {/* Right Column: Live ₹50 UPI QR Donation Widget */}
            <div className={cn(hideFounderCard ? "" : "lg:col-span-6")}>
              <div className="rounded-2xl border border-white/10 bg-[#07080c]/90 p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                      Support DED Studio with ₹50
                    </h3>
                    <p className="mt-1 text-xs text-slate-400 sm:text-sm">
                      Instant zero-fee UPI transfer to {SITE_CONFIG.founderName}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-300">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Verified UPI
                  </span>
                </div>

                {/* Amount Selector Pills + Custom Input */}
                <div className="mt-5 flex flex-wrap items-center gap-2">
                  {SITE_CONFIG.donationAmounts.map((preset) => {
                    const active = selectedPreset === preset;
                    return (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setSelectedPreset(preset)}
                        className={cn(
                          "min-h-[44px] rounded-xl px-4 py-2 text-sm font-semibold transition-all active:scale-95",
                          active
                            ? "bg-[#0052EE] text-white shadow-[0_0_20px_rgba(0,82,238,0.45)] ring-1 ring-[#6D9EFD]/50"
                            : "border border-white/10 bg-white/[0.04] text-slate-300 hover:border-white/20 hover:bg-white/[0.08] hover:text-white"
                        )}
                      >
                        ₹{preset}
                      </button>
                    );
                  })}
                  <div className="relative flex min-h-[44px] flex-1 basis-28 items-center">
                    <span className="pointer-events-none absolute left-3 text-sm font-semibold text-slate-400">
                      ₹
                    </span>
                    <input
                      type="number"
                      min={1}
                      max={100000}
                      inputMode="numeric"
                      aria-label="Custom donation amount in INR"
                      value={selectedPreset === "custom" ? customValue : ""}
                      placeholder="Custom"
                      onFocus={() => setSelectedPreset("custom")}
                      onChange={(e) => {
                        setSelectedPreset("custom");
                        setCustomValue(e.target.value);
                      }}
                      className={cn(
                        "h-11 w-full rounded-xl border bg-white/[0.04] pl-7 pr-3 text-sm font-medium text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#0052EE]",
                        selectedPreset === "custom"
                          ? "border-[#6D9EFD]/60 bg-white/[0.07]"
                          : "border-white/10"
                      )}
                    />
                  </div>
                </div>

                {/* QR + Copy Controls */}
                <div className="mt-6 flex flex-col items-center gap-5 sm:flex-row sm:items-stretch">
                  <div className="flex flex-col items-center justify-center rounded-2xl bg-white p-3.5 shadow-[0_12px_36px_rgba(0,0,0,0.45)]">
                    <VectorQrCode value={upiUri} />
                    <span className="mt-1.5 font-mono text-[11px] font-semibold tracking-tight text-slate-700">
                      SCAN TO PAY ₹{amount}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between gap-3 w-full">
                    <div className="space-y-2.5">
                      {/* Phone number copy */}
                      <div className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5">
                        <div className="min-w-0">
                          <div className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                            UPI Phone Number
                          </div>
                          <div className="truncate font-mono text-sm font-semibold text-white">
                            {SITE_CONFIG.upiPhone}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => copyText(SITE_CONFIG.upiPhone, "phone")}
                          aria-label="Copy UPI phone number"
                          className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.06] px-3 text-xs font-medium text-slate-200 transition-colors hover:bg-white/[0.12]"
                        >
                          {copiedField === "phone" ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-emerald-400" />
                              <span className="text-emerald-300">Copied!</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>

                      {/* UPI ID copy */}
                      <div className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5">
                        <div className="min-w-0">
                          <div className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                            UPI VPA ID
                          </div>
                          <div className="truncate font-mono text-xs font-medium text-slate-200 sm:text-sm">
                            {SITE_CONFIG.upiId}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => copyText(SITE_CONFIG.upiId, "upi")}
                          aria-label="Copy UPI VPA ID"
                          className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.06] px-3 text-xs font-medium text-slate-200 transition-colors hover:bg-white/[0.12]"
                        >
                          {copiedField === "upi" ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-emerald-400" />
                              <span className="text-emerald-300">Copied!</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    {/* Mobile 1-tap UPI Deep Link */}
                    <a
                      href={upiUri}
                      className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#0052EE] px-4 py-3 text-sm font-semibold text-white shadow-[0_0_24px_rgba(0,82,238,0.45)] transition-all hover:bg-[#2B70FF] active:scale-[0.98]"
                    >
                      <Smartphone className="h-4 w-4" />
                      <span>Pay ₹{amount} in UPI App</span>
                    </a>

                    {/* Supported App Badges */}
                    <div className="flex flex-wrap items-center justify-center gap-1.5 sm:justify-start">
                      {UPI_APPS.map((app) => (
                        <span
                          key={app}
                          className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-slate-300"
                        >
                          {app}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
