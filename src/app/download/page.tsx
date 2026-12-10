import type { Metadata } from "next";
import { DownloadClient } from "@/components/DownloadClient";
import { UpiDonationSection } from "@/components/UpiDonationSection";
import { BlurText } from "@/components/motion/BlurText";

export const metadata: Metadata = {
  title: "Download DED Studio for Windows",
  description:
    "Download DED Studio v1.0.0 for Windows 10 & 11 (.exe installer or Microsoft Store) with SHA-256 verification checksums.",
};

export default function DownloadPage() {
  return (
    <div className="mx-auto w-full max-w-[1060px] px-4 pb-24 pt-24 sm:px-6 sm:pt-28">
      <div className="mx-auto max-w-[660px] text-center">
        <p className="text-[12px] tracking-[0.04em] text-[#5C5C61]">
          Windows 10 &amp; 11 (x64) · Version 1.0.0
        </p>
        <BlurText
          as="h1"
          priority
          text="Download <em>DED Studio</em>"
          className="mt-3 font-display text-[36px] font-semibold leading-[1.06] tracking-[-0.03em] text-[#F5F5F7] sm:text-[52px]"
        />
        <p className="mt-4 text-[15px] leading-[1.6] text-[#86868B] sm:text-[17px]">
          Free and open source forever. Install via the signed Microsoft Store package or verify and
          run the standalone Windows installer.
        </p>
      </div>

      <div className="mt-12">
        <DownloadClient />
      </div>

      <div className="mt-20">
        <UpiDonationSection hideFounderCard standaloneHeader />
      </div>
    </div>
  );
}
