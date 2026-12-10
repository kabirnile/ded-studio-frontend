import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Official Microsoft Store–compliant Privacy Policy for DED Studio by Deducia, Inc. 100% local-first screen, audio, and webcam processing.",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 pb-24 pt-12 sm:px-6 sm:pt-16 lg:px-8">
      <div className="mb-10">
        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-medium text-emerald-300">
          <ShieldCheck className="h-3.5 w-3.5" />
          100% Local-First Privacy
        </span>
        <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm text-slate-400">
          Effective Date: <strong className="text-slate-200">{SITE_CONFIG.effectiveDate}</strong>{" "}
          · Publisher: <strong className="text-slate-200">{SITE_CONFIG.companyName}</strong> ·
          Product: <strong className="text-slate-200">{SITE_CONFIG.productName}</strong>
        </p>
      </div>

      <article className="obsidian-card space-y-8 rounded-3xl p-6 text-sm leading-relaxed text-slate-300 sm:p-10 sm:text-base">
        <section className="space-y-3">
          <h2 className="font-display text-xl font-bold text-white">1. Core Privacy Commitment</h2>
          <p>
            {SITE_CONFIG.productName}, published by {SITE_CONFIG.companyName}, is engineered as an
            offline-first, strictly local desktop screen recorder and motion editor for Windows. We
            do not operate cloud recording storage, mandatory user accounts, hidden telemetry, or
            advertising trackers. Your screen captures, microphone recordings, webcam streams, and
            exported files remain exclusively on your local computer unless you explicitly upload or
            share them outside the application.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-xl font-bold text-white">
            2. Information Processed Locally on Your Device
          </h2>
          <p>
            All media capture, timeline rendering, automatic zoom calculation, and video export
            tasks run strictly inside your Windows environment:
          </p>
          <ul className="list-disc space-y-2 pl-5 text-slate-300">
            <li>
              <strong className="text-white">Display & Window Video:</strong> Captured via native
              Windows Graphics Capture (<code className="font-mono text-slate-200">wgc-capture</code>
              ) only when you explicitly start a recording session.
            </li>
            <li>
              <strong className="text-white">Webcam & Microphone / System Audio:</strong> Accessed
              only when enabled by you in the recording controls and written directly to your
              chosen local project folder.
            </li>
            <li>
              <strong className="text-white">Cursor Coordinates & Click Events:</strong> Recorded
              locally alongside your session inside{" "}
              <code className="font-mono text-slate-200">{SITE_CONFIG.projectExtension}</code>{" "}
              projects strictly to power smooth pointer interpolation and automatic zoom framing.
              Keystrokes are never logged to external servers.
            </li>
            <li>
              <strong className="text-white">Local Speech Captions:</strong> Optional subtitle
              transcription runs locally on your PC; voice audio is never transmitted to remote
              servers.
            </li>
            <li>
              <strong className="text-white">Local Preferences:</strong> UI settings and language
              choices are stored locally in your Windows application data directory.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-xl font-bold text-white">
            3. Windows & Microsoft Store Permissions
          </h2>
          <p>
            To deliver desktop recording functionality on Windows 10 and Windows 11 (including the
            Microsoft Store MSIX distribution <code className="font-mono">{SITE_CONFIG.msStoreProductId}</code>),{" "}
            {SITE_CONFIG.productName} may request access to the following system capabilities only
            when invoked by you:
          </p>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <strong className="text-white">Screen & Window Capture:</strong> Required to record
              monitors, windows, or custom regions.
            </li>
            <li>
              <strong className="text-white">Microphone & Camera:</strong> Optional permissions used
              only when you enable voice narration or webcam bubble overlays.
            </li>
            <li>
              <strong className="text-white">Local File System Access:</strong> Used strictly to
              save <code className="font-mono">{SITE_CONFIG.projectExtension}</code> workspaces and
              exported MP4/GIF files to folders you select.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-xl font-bold text-white">
            4. Zero Telemetry, Zero Sale of Data & Website Policy
          </h2>
          <p>
            The {SITE_CONFIG.productName} desktop application collects zero personal data, crash
            dumps containing screen content, or behavioral usage analytics. On our official website (
            <code className="font-mono">{SITE_CONFIG.siteUrl}</code>), we do not set advertising
            cookies or sell visitor data. Static downloads link directly to GitHub Releases or the
            Microsoft Store.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-xl font-bold text-white">
            5. Voluntary UPI Donations & Third-Party Links
          </h2>
          <p>
            If you voluntarily support {SITE_CONFIG.productName} through our UPI QR or{" "}
            <code className="font-mono">upi://pay</code> links, payment processing occurs directly
            inside your chosen NPCI/UPI banking application (such as GPay, PhonePe, Paytm, or
            BHIM). {SITE_CONFIG.companyName} does not collect or store bank account credentials,
            card numbers, or UPI PINs on this website.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-xl font-bold text-white">6. Contact Information</h2>
          <p>
            For any privacy questions or Microsoft Store compliance inquiries regarding{" "}
            {SITE_CONFIG.productName}, contact{" "}
            <strong className="text-white">{SITE_CONFIG.founderName}</strong> at{" "}
            <a
              href={`mailto:${SITE_CONFIG.supportEmail}`}
              className="text-[#8BB4FF] underline underline-offset-4 hover:text-white"
            >
              {SITE_CONFIG.supportEmail}
            </a>{" "}
            or visit{" "}
            <Link href="/support" className="text-[#8BB4FF] underline underline-offset-4 hover:text-white">
              {SITE_CONFIG.siteUrl}/support
            </Link>
            .
          </p>
        </section>
      </article>
    </div>
  );
}
