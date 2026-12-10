import type { Metadata } from "next";
import { SupportClient } from "@/components/SupportClient";
import { UpiDonationSection } from "@/components/UpiDonationSection";

export const metadata: Metadata = {
  title: "Support & Help Center",
  description:
    "Troubleshooting guides, GitHub issue reporting, X support (@deducia_kabir), and founder contact for DED Studio.",
};

export default function SupportPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-20 pt-12 sm:px-6 sm:pt-16 lg:px-8">
      <div className="mx-auto max-w-3xl text-center">
        <span className="inline-flex items-center rounded-full border border-[#6D9EFD]/25 bg-[#0052EE]/10 px-3.5 py-1 text-xs font-medium text-[#8BB4FF]">
          DED Studio Help & Support
        </span>
        <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          How can we help?
        </h1>
        <p className="mt-4 text-base text-slate-300 sm:text-lg">
          Quick Windows capture troubleshooting, direct developer contact on X, and GitHub issue
          reporting.
        </p>
      </div>

      <div className="mt-12">
        <SupportClient />
      </div>

      <div className="mt-12">
        <UpiDonationSection id="support-donate" />
      </div>
    </div>
  );
}
