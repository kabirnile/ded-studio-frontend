"use client";

import { useMemo, useState } from "react";
import QRCode from "qrcode";
import { motion } from "framer-motion";
import { Check, Copy, Smartphone } from "lucide-react";
import { SITE_CONFIG, buildUpiUri } from "@/config/site";
import { GitHubIcon, XSocialIcon } from "@/components/Icons";
import { AppleButton } from "@/components/ui/AppleButton";
import { CinematicBlurSection } from "@/components/motion/CinematicBlurSection";
import { BlurText } from "@/components/motion/BlurText";
import { cn } from "@/lib/utils";

const UPI_APPS = ["GPay", "PhonePe", "Paytm", "BHIM"] as const;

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
          fill="#000000"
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
      // Clipboard unavailable in restricted contexts
    }
  };

  return (
    <section id={id} className="relative scroll-mt-24 px-4 sm:px-6">
      <CinematicBlurSection plateau={[0.14, 0.86]} className="mx-auto max-w-[1040px]">
        <div
          className={cn(
            "rounded-[28px] border border-white/[0.08] bg-[#111113] p-7 sm:p-12",
            hideFounderCard ? "mx-auto max-w-[580px]" : ""
          )}
        >
          <div
            className={cn(
              "grid gap-10 lg:gap-12",
              hideFounderCard ? "grid-cols-1" : "grid-cols-1 lg:grid-cols-12 lg:items-center"
            )}
          >
            {/* Left Column: Founder Story */}
            {!hideFounderCard && (
              <div className="space-y-6 lg:col-span-6">
                <div className="flex items-center gap-4">
                  <div className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-white/[0.12] bg-[#0A0A0B] sm:h-24 sm:w-24">
                    <img
                      src="/images/founder-kabir.webp"
                      alt="Kabir Hussain — Founder & CEO, Deducia, Inc."
                      className="h-full w-full object-cover object-top"
                      width={96}
                      height={96}
                    />
                  </div>
                  <div>
                    <h3 className="font-sans text-[18px] font-medium tracking-[-0.015em] text-[#F5F5F7]">
                      {SITE_CONFIG.founderName}
                    </h3>
                    <p className="mt-0.5 text-[13px] text-[#86868B]">{SITE_CONFIG.founderTitle}</p>
                  </div>
                </div>

                <BlurText
                  as="h2"
                  text="Built <em>independently</em> for Windows"
                  className="font-display text-[30px] font-semibold leading-[1.08] tracking-[-0.028em] text-[#F5F5F7] sm:text-[38px]"
                />

                <p className="text-[15px] leading-[1.65] text-[#86868B]">
                  “Creators on Windows deserve effortless zoom framing, silky cursor glides, and
                  complete local privacy without monthly subscriptions or watermarks. Your
                  voluntary ₹50 UPI support keeps DED Studio free and evolving.”
                </p>

                <div className="flex flex-wrap gap-3">
                  <AppleButton variant="quiet-dark" size="md" href={SITE_CONFIG.xUrl} external>
                    <XSocialIcon className="h-3.5 w-3.5 shrink-0" />
                    <span>Follow {SITE_CONFIG.xHandle}</span>
                  </AppleButton>
                  <AppleButton variant="quiet-dark" size="md" href={SITE_CONFIG.appRepoUrl} external>
                    <GitHubIcon className="h-4 w-4 shrink-0" />
                    <span>GitHub Source</span>
                  </AppleButton>
                </div>
              </div>
            )}

            {/* Right Column: Live ₹50 UPI QR Widget */}
            <div className={cn(hideFounderCard ? "" : "lg:col-span-6")}>
              <div className="rounded-[22px] border border-white/[0.07] bg-[#0A0A0B] p-5 sm:p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-[22px] font-semibold tracking-[-0.02em] text-[#F5F5F7]">
                    Support with ₹{amount}
                  </h3>
                  <span className="text-[12px] text-[#5C5C61]">Zero-fee Indian UPI</span>
                </div>

                {/* Liquid Amount Selector Pills */}
                <div className="mt-4 flex flex-wrap items-center gap-1.5 rounded-2xl border border-white/[0.07] bg-black p-1.5">
                  {SITE_CONFIG.donationAmounts.map((preset) => {
                    const active = selectedPreset === preset;
                    return (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setSelectedPreset(preset)}
                        className={cn(
                          "relative min-h-[40px] flex-1 rounded-xl px-3 text-[13px] font-medium transition-colors",
                          active ? "text-black" : "text-[#86868B] hover:text-[#F5F5F7]"
                        )}
                      >
                        {active && (
                          <motion.span
                            layoutId="upi-amount-pill"
                            transition={{ type: "spring", stiffness: 360, damping: 32 }}
                            className="absolute inset-0 rounded-xl bg-[#F5F5F7]"
                          />
                        )}
                        <span className="relative z-10">₹{preset}</span>
                      </button>
                    );
                  })}
                  <div className="relative flex min-h-[40px] w-24 items-center">
                    <span className="pointer-events-none absolute left-2.5 text-[13px] text-[#5C5C61]">
                      ₹
                    </span>
                    <input
                      type="number"
                      min={1}
                      max={100000}
                      inputMode="numeric"
                      aria-label="Custom donation amount in INR"
                      value={selectedPreset === "custom" ? customValue : ""}
                      placeholder="Other"
                      onFocus={() => setSelectedPreset("custom")}
                      onChange={(e) => {
                        setSelectedPreset("custom");
                        setCustomValue(e.target.value);
                      }}
                      className={cn(
                        "h-10 w-full rounded-xl border bg-[#111113] pl-6 pr-2 text-[13px] text-[#F5F5F7] placeholder:text-[#5C5C61] focus:outline-none",
                        selectedPreset === "custom" ? "border-white/40" : "border-white/[0.08]"
                      )}
                    />
                  </div>
                </div>

                {/* QR + Copy Controls */}
                <div className="mt-5 flex flex-col items-center gap-5 sm:flex-row sm:items-stretch">
                  <div className="flex flex-col items-center justify-center rounded-2xl bg-white p-3">
                    <VectorQrCode value={upiUri} />
                    <span className="mt-1.5 font-mono text-[11px] font-semibold text-black">
                      PAY ₹{amount}
                    </span>
                  </div>

                  <div className="flex w-full flex-1 flex-col justify-between gap-3">
                    <div className="space-y-2.5">
                      {/* Phone Copy */}
                      <div className="flex items-center justify-between gap-2 rounded-xl border border-white/[0.07] bg-[#111113] px-3.5 py-2.5">
                        <div className="min-w-0">
                          <div className="text-[11px] text-[#5C5C61]">UPI Phone</div>
                          <div className="truncate font-mono text-[13px] text-[#F5F5F7]">
                            {SITE_CONFIG.upiPhone}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => copyText(SITE_CONFIG.upiPhone, "phone")}
                          aria-label="Copy UPI phone number"
                          className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-lg border border-white/[0.1] bg-black px-2.5 text-[12px] text-[#D1D1D6] transition-colors hover:border-white/[0.22] hover:text-white"
                        >
                          {copiedField === "phone" ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-white" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>

                      {/* UPI VPA Copy */}
                      <div className="flex items-center justify-between gap-2 rounded-xl border border-white/[0.07] bg-[#111113] px-3.5 py-2.5">
                        <div className="min-w-0">
                          <div className="text-[11px] text-[#5C5C61]">UPI ID</div>
                          <div className="truncate font-mono text-[12px] text-[#D1D1D6]">
                            {SITE_CONFIG.upiId}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => copyText(SITE_CONFIG.upiId, "upi")}
                          aria-label="Copy UPI VPA ID"
                          className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-lg border border-white/[0.1] bg-black px-2.5 text-[12px] text-[#D1D1D6] transition-colors hover:border-white/[0.22] hover:text-white"
                        >
                          {copiedField === "upi" ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-white" />
                              <span>Copied</span>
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

                    <AppleButton variant="solid-dark" size="md" href={upiUri} className="w-full">
                      <Smartphone className="h-4 w-4 shrink-0" />
                      <span>Pay ₹{amount} in UPI App</span>
                    </AppleButton>

                    <p className="text-center font-mono text-[11px] text-[#5C5C61] sm:text-left">
                      {UPI_APPS.join(" · ")}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </CinematicBlurSection>
    </section>
  );
}
