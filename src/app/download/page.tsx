import type { Metadata } from "next";
import { DownloadClient } from "@/components/DownloadClient";
import { UpiDonationSection } from "@/components/UpiDonationSection";

export const metadata: Metadata = {
  title: "Download DED Studio for Windows",
  description:
    "Download DED Studio v1.0.0 for Windows 10 & 11 (.exe installer or Microsoft Store) with SHA-256 verification checksums.",
};

export default function DownloadPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-20 pt-12 sm:px-6 sm:pt-16 lg:px-8">
      <div className="mx-auto max-w-3xl text-center">
        <span className="inline-flex items-center rounded-full border border-[#6D9EFD]/25 bg-[#0052EE]/10 px-3.5 py-1 text-xs font-medium text-[#8BB4FF]">
          Windows 10 & 11 (x64) · Version 1.0.0
        </span>
        <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          Download DED Studio
        </h1>
        <p className="mt-4 text-base text-slate-300 sm:text-lg">
          100% free and open source. Install directly via the signed Microsoft Store package or
          verify and run the standalone Windows installer.
        </p>
      </div>

      <div className="mt-12">
        <DownloadClient />
      </div>

      <div className="mt-16">
        <div className="mb-6 text-center">
          <h2 className="font-display text-2xl font-bold text-white">
            Enjoying DED Studio? Chip in ₹50
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Zero subscription paywalls—voluntary UPI tips help keep updates shipping fast.
          </p>
        </div>
        <UpiDonationSection hideFounderCard standaloneHeader />
      </div>
    </div>
  );
}
