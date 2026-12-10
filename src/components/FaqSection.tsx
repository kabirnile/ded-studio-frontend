"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { cn } from "@/lib/utils";

const FAQS = [
  {
    q: "Is DED Studio really free and open source?",
    a: `Yes. DED Studio by ${SITE_CONFIG.companyName} is 100% free and open-source under ${SITE_CONFIG.license}. Every feature—including 4K 60fps MP4 & GIF exports, automatic zooms, cursor smoothing, dynamic webcam bubbles, and local captions—is unlocked with zero subscriptions or watermarks.`,
  },
  {
    q: "Can I use DED Studio for commercial projects and client work?",
    a: "Yes. You can record and export unlimited product demos, YouTube courses, SaaS onboarding videos, and paid client deliverables with zero commercial upsells or licensing fees.",
  },
  {
    q: "What is the difference between the Microsoft Store version and the .exe installer?",
    a: "Both install the identical DED Studio v1.0.0 Windows x64 application. The Microsoft Store listing (9P8V09H9G2SJ) provides automatic background updates and zero SmartScreen prompts, while the standalone .exe installer (DED-Studio-Setup-1.0.0-x64.exe) can be verified directly via SHA-256 checksums and installed offline.",
  },
  {
    q: "What are .deducia project files?",
    a: "Every recording can be saved as a portable .deducia project bundle that keeps your raw display capture, microphone/system audio tracks, webcam bubble layers, zoom keyframes, and cursor styling non-destructive so you can re-edit any project anytime.",
  },
  {
    q: "Does DED Studio upload my recordings or audio to the cloud?",
    a: "Never. DED Studio is 100% local-first: Windows Graphics Capture (wgc-capture), local transcription, voice cleanup, timeline rendering, and 4K hardware-accelerated exports run strictly on your Windows PC. Nothing ever leaves your machine.",
  },
  {
    q: "What Windows versions and hardware are supported?",
    a: "DED Studio supports Windows 10 (version 1903 or newer) and Windows 11 on 64-bit x64 PCs. Multi-monitor DPI scaling and hardware video encoding work out of the box.",
  },
  {
    q: "How can I support DED Studio with ₹50 via UPI?",
    a: `Scroll to the Founder & UPI section or visit /donate to scan the instant QR code or tap Pay in any UPI app (GPay, PhonePe, Paytm, BHIM) using ${SITE_CONFIG.upiPhone}. Voluntary tips go directly toward accelerating new Windows capture and editing features.`,
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="relative scroll-mt-20 py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#6D9EFD]">
            Questions & Answers
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Everything you need to know.
          </h2>
        </div>

        <div className="mt-10 space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.q}
                className={cn(
                  "obsidian-card overflow-hidden rounded-2xl transition-colors",
                  isOpen ? "border-[#6D9EFD]/30" : ""
                )}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex min-h-[60px] w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6"
                >
                  <span className="font-display text-base font-semibold text-white sm:text-lg">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={cn(
                      "h-5 w-5 shrink-0 text-slate-400 transition-transform duration-200",
                      isOpen ? "rotate-180 text-[#6D9EFD]" : ""
                    )}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-white/[0.06] px-5 pb-5 pt-3.5 text-sm leading-relaxed text-slate-300 sm:px-6 sm:text-base">
                        {item.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
