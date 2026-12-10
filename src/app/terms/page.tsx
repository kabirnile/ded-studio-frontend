import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";
import { BlurText } from "@/components/motion/BlurText";
import { CinematicBlurSection } from "@/components/motion/CinematicBlurSection";

export const metadata: Metadata = {
  title: "Terms of Service & License",
  description:
    "Terms of Service and GNU AGPL-3.0 Open-Source License disclosure for DED Studio by Deducia, Inc.",
};

export default function TermsPage() {
  return (
    <div className="mx-auto w-full max-w-[740px] px-4 pb-24 pt-24 sm:px-6 sm:pt-28">
      <div className="mb-12 border-b border-white/[0.08] pb-8">
        <p className="text-[12px] tracking-[0.04em] text-[#5C5C61]">
          Open Source · {SITE_CONFIG.license}
        </p>
        <BlurText
          as="h1"
          priority
          text="Terms of <em>Service</em>"
          className="mt-3 font-display text-[36px] font-semibold leading-[1.06] tracking-[-0.03em] text-[#F5F5F7] sm:text-[50px]"
        />
        <p className="mt-4 text-[13px] text-[#86868B]">
          Effective Date: <strong className="font-medium text-[#D1D1D6]">{SITE_CONFIG.effectiveDate}</strong>{" "}
          · Publisher: <strong className="font-medium text-[#D1D1D6]">{SITE_CONFIG.companyName}</strong>
        </p>
      </div>

      <article className="space-y-10 text-[15px] leading-[1.7] text-[#86868B]">
        <CinematicBlurSection plateau={[0.08, 0.92]}>
          <section id="license" className="scroll-mt-24 space-y-3">
            <h2 className="font-sans text-[19px] font-medium tracking-[-0.015em] text-[#F5F5F7]">
              1. GNU AGPL-3.0 Open-Source Software License
            </h2>
            <p>
              {SITE_CONFIG.productName} is free, open-source software published by{" "}
              {SITE_CONFIG.companyName} under the{" "}
              <strong className="font-medium text-[#D1D1D6]">
                GNU Affero General Public License v3.0 ({SITE_CONFIG.license})
              </strong>
              . You may inspect, build, fork, and distribute source code modifications strictly in
              accordance with the terms of the AGPL-3.0 license published at{" "}
              <a
                href={SITE_CONFIG.appRepoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#D1D1D6] underline decoration-white/25 underline-offset-4 hover:text-white"
              >
                {SITE_CONFIG.appRepoUrl}
              </a>
              .
            </p>
          </section>
        </CinematicBlurSection>

        <CinematicBlurSection plateau={[0.08, 0.92]}>
          <section className="space-y-3">
            <h2 className="font-sans text-[19px] font-medium tracking-[-0.015em] text-[#F5F5F7]">
              2. Unrestricted Personal &amp; Commercial Video Ownership
            </h2>
            <p>
              You retain 100% ownership and copyright over every screen recording,{" "}
              <code className="font-mono text-[#D1D1D6]">{SITE_CONFIG.projectExtension}</code>{" "}
              project, MP4 video, and GIF exported with {SITE_CONFIG.productName}. Personal
              tutorials, open-source documentation, paid online courses, SaaS launches, and
              commercial client projects are explicitly permitted with zero royalties and zero
              watermarks.
            </p>
          </section>
        </CinematicBlurSection>

        <CinematicBlurSection plateau={[0.08, 0.92]}>
          <section className="space-y-3">
            <h2 className="font-sans text-[19px] font-medium tracking-[-0.015em] text-[#F5F5F7]">
              3. Responsible Recording Compliance
            </h2>
            <p>
              You are solely responsible for ensuring you possess legal authorization to capture any
              content, audio, or third-party material recorded on your computer and for complying
              with applicable privacy, copyright, and confidentiality laws in your jurisdiction.
            </p>
          </section>
        </CinematicBlurSection>

        <CinematicBlurSection plateau={[0.08, 0.92]}>
          <section className="space-y-3">
            <h2 className="font-sans text-[19px] font-medium tracking-[-0.015em] text-[#F5F5F7]">
              4. Voluntary UPI Donations
            </h2>
            <p>
              All ₹50 and custom UPI tips sent through our{" "}
              <Link
                href="/donate"
                className="text-[#D1D1D6] underline decoration-white/25 underline-offset-4 hover:text-white"
              >
                donation page
              </Link>{" "}
              or QR codes are purely voluntary contributions supporting independent development of{" "}
              {SITE_CONFIG.productName}. Donations do not unlock proprietary tiers—every feature is
              free for everyone—and are non-refundable digital tips.
            </p>
          </section>
        </CinematicBlurSection>

        <CinematicBlurSection plateau={[0.08, 0.92]}>
          <section className="space-y-3">
            <h2 className="font-sans text-[19px] font-medium tracking-[-0.015em] text-[#F5F5F7]">
              5. Disclaimer of Warranties &amp; Limitation of Liability
            </h2>
            <p>
              {SITE_CONFIG.productName} is provided “as is”, without warranty of any kind, express
              or implied, including but not limited to merchantability, fitness for a particular
              purpose, and non-infringement. To the maximum extent permitted by law,{" "}
              {SITE_CONFIG.companyName} and its contributors shall not be liable for any direct or
              indirect damages arising from use or inability to use the software.
            </p>
          </section>
        </CinematicBlurSection>

        <CinematicBlurSection plateau={[0.08, 0.92]}>
          <section className="space-y-3">
            <h2 className="font-sans text-[19px] font-medium tracking-[-0.015em] text-[#F5F5F7]">
              6. Contact
            </h2>
            <p>
              Questions regarding these Terms or licensing? Reach{" "}
              <strong className="font-medium text-[#D1D1D6]">{SITE_CONFIG.founderName}</strong> at{" "}
              <a
                href={SITE_CONFIG.mailtoUrl}
                className="text-[#D1D1D6] underline decoration-white/25 underline-offset-4 hover:text-white"
              >
                {SITE_CONFIG.supportEmail}
              </a>{" "}
              or via{" "}
              <a
                href={SITE_CONFIG.xUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#D1D1D6] underline decoration-white/25 underline-offset-4 hover:text-white"
              >
                {SITE_CONFIG.xHandle}
              </a>
              .
            </p>
          </section>
        </CinematicBlurSection>
      </article>
    </div>
  );
}
