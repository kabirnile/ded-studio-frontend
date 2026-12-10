import type { Metadata } from "next";
import { Heart } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { UpiDonationSection } from "@/components/UpiDonationSection";

export const metadata: Metadata = {
  title: "Donate ₹50 via UPI",
  description: `Support DED Studio and founder ${SITE_CONFIG.founderName} with a quick ₹50 UPI contribution (${SITE_CONFIG.upiPhone}).`,
};

export default function DonatePage() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 pb-24 pt-12 sm:px-6 sm:pt-16 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#6D9EFD]/25 bg-[#0052EE]/10 px-3.5 py-1 text-xs font-medium text-[#8BB4FF]">
          <Heart className="h-3.5 w-3.5 fill-[#6D9EFD]/40 text-[#6D9EFD]" />
          Fuel Independent Windows Software
        </span>
        <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          Support DED Studio with ₹50
        </h1>
        <p className="mt-4 text-base text-slate-300 sm:text-lg">
          DED Studio will always stay free and watermark-free. Scan the QR code below or tap to
          pay directly in any Indian UPI app.
        </p>
      </div>

      <UpiDonationSection id="upi-qr" standaloneHeader />
    </div>
  );
}
