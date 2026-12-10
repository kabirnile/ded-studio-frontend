import type { Metadata } from "next";
import Link from "next/link";
import { Scale } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms of Service & License",
  description:
    "Terms of Service and GNU AGPL-3.0 Open-Source License disclosure for DED Studio by Deducia, Inc.",
};

export default function TermsPage() {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 pb-24 pt-12 sm:px-6 sm:pt-16 lg:px-8">
      <div className="mb-10">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#6D9EFD]/30 bg-[#0052EE]/10 px-3.5 py-1 text-xs font-medium text-[#8BB4FF]">
          <Scale className="h-3.5 w-3.5" />
          Open Source · {SITE_CONFIG.license}
        </span>
        <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          Terms of Service & License
        </h1>
        <p className="mt-3 text-sm text-slate-400">
          Effective Date: <strong className="text-slate-200">{SITE_CONFIG.effectiveDate}</strong>{" "}
          · Publisher: <strong className="text-slate-200">{SITE_CONFIG.companyName}</strong>
        </p>
      </div>

      <article className="obsidian-card space-y-8 rounded-3xl p-6 text-sm leading-relaxed text-slate-300 sm:p-10 sm:text-base">
        <section id="license" className="scroll-mt-24 space-y-3">
          <h2 className="font-display text-xl font-bold text-white">
            1. GNU AGPL-3.0 Open-Source Software License
          </h2>
          <p>
            {SITE_CONFIG.productName} is free, open-source software published by{" "}
            {SITE_CONFIG.companyName} under the <strong className="text-white">GNU Affero General Public License v3.0 ({SITE_CONFIG.license})</strong>.
            You may inspect, build, fork, and distribute source code modifications strictly in
            accordance with the terms of the AGPL-3.0 license published in our source repository at{" "}
            <a
              href={SITE_CONFIG.appRepoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#8BB4FF] underline underline-offset-4 hover:text-white"
            >
              {SITE_CONFIG.appRepoUrl}
            </a>
            .
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-xl font-bold text-white">
            2. Unrestricted Personal & Commercial Video Ownership
          </h2>
          <p>
            You retain 100% ownership and copyright over every screen recording,{" "}
            <code className="font-mono text-slate-200">{SITE_CONFIG.projectExtension}</code>{" "}
            project, MP4 video, and GIF exported with {SITE_CONFIG.productName}. Personal tutorials,
            open-source documentation, paid online courses, SaaS launches, and commercial client
            projects are explicitly permitted with zero royalties and zero watermarks.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-xl font-bold text-white">
            3. Responsible Recording Compliance
          </h2>
          <p>
            You are solely responsible for ensuring you possess legal authorization to capture any
            content, audio, or third-party material recorded on your computer and for complying with
            applicable privacy, copyright, and confidentiality laws in your jurisdiction.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-xl font-bold text-white">
            4. Voluntary UPI Donations
          </h2>
          <p>
            All ₹50 / custom UPI tips sent through our{" "}
            <Link href="/donate" className="text-[#8BB4FF] underline underline-offset-4 hover:text-white">
              donation page
            </Link>{" "}
            or QR codes are purely voluntary contributions supporting independent development of{" "}
            {SITE_CONFIG.productName}. Donations do not unlock proprietary tiers (every software
            feature is already free for everyone) and are generally non-refundable digital tips.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-xl font-bold text-white">
            5. Disclaimer of Warranties & Limitation of Liability
          </h2>
          <p>
            {SITE_CONFIG.productName} is provided “as is”, without warranty of any kind, express or
            implied, including but not limited to merchantability, fitness for a particular purpose,
            and non-infringement. To the maximum extent permitted by law, {SITE_CONFIG.companyName}{" "}
            and its contributors shall not be liable for any direct or indirect damages arising from
            use or inability to use the software.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-xl font-bold text-white">6. Contact</h2>
          <p>
            Questions regarding these Terms or licensing? Reach{" "}
            <strong className="text-white">{SITE_CONFIG.founderName}</strong> at{" "}
            <a
              href={`mailto:${SITE_CONFIG.supportEmail}`}
              className="text-[#8BB4FF] underline underline-offset-4 hover:text-white"
            >
              {SITE_CONFIG.supportEmail}
            </a>{" "}
            or via{" "}
            <a
              href={SITE_CONFIG.xUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#8BB4FF] underline underline-offset-4 hover:text-white"
            >
              {SITE_CONFIG.xHandle}
            </a>
            .
          </p>
        </section>
      </article>
    </div>
  );
}
