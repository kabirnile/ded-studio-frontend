import type { Metadata } from "next";
import { SupportClient } from "@/components/SupportClient";
import { UpiDonationSection } from "@/components/UpiDonationSection";
import { BlurText } from "@/components/motion/BlurText";

export const metadata: Metadata = {
  title: "Support & Help Center",
  description:
    "Troubleshooting guides, direct email support (kabirnile@gmail.com), GitHub issue reporting, and X support (@deducia_kabir) for DED Studio.",
};

export default function SupportPage() {
  return (
    <div className="mx-auto w-full max-w-[1060px] px-4 pb-24 pt-24 sm:px-6 sm:pt-28">
      <div className="mx-auto max-w-[660px] text-center">
        <p className="text-[12px] tracking-[0.04em] text-[#5C5C61]">DED Studio Support</p>
        <BlurText
          as="h1"
          priority
          text="How can we <em>help?</em>"
          className="mt-3 font-display text-[36px] font-semibold leading-[1.06] tracking-[-0.03em] text-[#F5F5F7] sm:text-[52px]"
        />
        <p className="mt-4 text-[15px] leading-[1.6] text-[#86868B] sm:text-[17px]">
          Windows capture troubleshooting, direct developer email support, and GitHub issue
          reporting.
        </p>
      </div>

      <div className="mt-12">
        <SupportClient />
      </div>

      <div className="mt-20">
        <UpiDonationSection id="support-donate" />
      </div>
    </div>
  );
}
