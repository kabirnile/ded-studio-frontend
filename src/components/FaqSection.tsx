"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { CinematicBlurSection } from "@/components/motion/CinematicBlurSection";
import { BlurText } from "@/components/motion/BlurText";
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
    a: "Both install the identical DED Studio Windows x64 application. The Microsoft Store listing (9P8V09H9G2SJ) provides automatic background updates and zero SmartScreen prompts, while the standalone .exe installer (DED-Studio-Setup-1.0.0-x64.exe) can be verified via SHA-256 checksums and installed offline.",
  },
  {
    q: "What are .deducia project files?",
    a: "Every recording saves as a portable .deducia project bundle keeping raw display capture, microphone/system audio tracks, webcam bubble layers, zoom keyframes, and cursor styling non-destructive so you can re-edit anytime.",
  },
  {
    q: "Does DED Studio upload my recordings or audio to the cloud?",
    a: "Never. DED Studio is 100% local-first: Windows Graphics Capture (wgc-capture), local transcription, voice cleanup, timeline rendering, and 4K hardware-accelerated exports run strictly on your PC.",
  },
  {
    q: "What Windows versions and hardware are supported?",
    a: "DED Studio supports Windows 10 (version 1903 or newer) and Windows 11 on 64-bit x64 PCs. Multi-monitor DPI scaling and hardware video encoding work out of the box.",
  },
  {
    q: "How can I support DED Studio with ₹50 via UPI?",
    a: `Scroll to the Founder & UPI card above or visit /donate to scan the live QR code or tap Pay in GPay, PhonePe, Paytm, or BHIM using ${SITE_CONFIG.upiPhone}.`,
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="relative scroll-mt-24 px-4 sm:px-6">
      <div className="mx-auto max-w-[820px]">
        <CinematicBlurSection className="text-center">
          <BlurText
            as="h2"
            text="Questions & <em>answers</em>"
            className="font-display text-[32px] font-semibold leading-[1.06] tracking-[-0.028em] text-[#F5F5F7] sm:text-[44px]"
          />
        </CinematicBlurSection>

        <CinematicBlurSection plateau={[0.14, 0.86]} className="mt-10 border-b border-white/[0.08]">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.q} className="border-t border-white/[0.08]">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex min-h-[60px] w-full items-center justify-between gap-4 py-5 text-left"
                >
                  <span className="font-sans text-[16px] font-medium tracking-[-0.01em] text-[#F5F5F7] sm:text-[17px]">
                    {item.q}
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
                      <p className="pb-5 pr-8 text-[14px] leading-[1.65] text-[#86868B] sm:text-[15px]">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </CinematicBlurSection>
      </div>
    </section>
  );
}
