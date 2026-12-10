import type { Metadata } from "next";
import { SITE_CONFIG } from "@/config/site";
import { UpiDonationSection } from "@/components/UpiDonationSection";
import { BlurText } from "@/components/motion/BlurText";

export const metadata: Metadata = {
  title: "Donate ₹50 via UPI",
  description: `Support DED Studio and founder ${SITE_CONFIG.founderName} with a quick ₹50 UPI contribution (${SITE_CONFIG.upiPhone}).`,
};

export default function DonatePage() {
  return (
    <div className="mx-auto w-full max-w-[1140px] px-4 pb-24 pt-24 sm:px-6 sm:pt-28">
      <div className="mx-auto mb-12 max-w-[640px] text-center">
        <p className="text-[12px] tracking-[0.04em] text-[#5C5C61]">
          Independent Windows Software
        </p>
        <BlurText
          as="h1"
          priority
          text="Support DED Studio with <em>₹50</em>"
          className="mt-3 font-display text-[36px] font-semibold leading-[1.06] tracking-[-0.03em] text-[#F5F5F7] sm:text-[52px]"
        />
        <p className="mt-4 text-[15px] leading-[1.6] text-[#86868B] sm:text-[17px]">
          DED Studio will always remain free and watermark-free. Scan the QR code or tap to pay
          directly in any Indian UPI app.
        </p>
      </div>

      <UpiDonationSection id="upi-qr" standaloneHeader />
    </div>
  );
}
