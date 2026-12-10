import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";
import { BlurText } from "@/components/motion/BlurText";
import { CinematicBlurSection } from "@/components/motion/CinematicBlurSection";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Official Microsoft Store–compliant Privacy Policy for DED Studio by Deducia, Inc. 100% local-first screen, audio, and webcam processing.",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto w-full max-w-[740px] px-4 pb-24 pt-24 sm:px-6 sm:pt-28">
      <div className="mb-12 border-b border-white/[0.08] pb-8">
        <p className="text-[12px] tracking-[0.04em] text-[#5C5C61]">
          100% Local-First Privacy
        </p>
        <BlurText
          as="h1"
          priority
          text="Privacy <em>Policy</em>"
          className="mt-3 font-display text-[36px] font-semibold leading-[1.06] tracking-[-0.03em] text-[#F5F5F7] sm:text-[50px]"
        />
        <p className="mt-4 text-[13px] text-[#86868B]">
          Effective Date: <strong className="font-medium text-[#D1D1D6]">{SITE_CONFIG.effectiveDate}</strong>{" "}
          · Publisher: <strong className="font-medium text-[#D1D1D6]">{SITE_CONFIG.companyName}</strong> ·
          Product: <strong className="font-medium text-[#D1D1D6]">{SITE_CONFIG.productName}</strong>
        </p>
      </div>

      <article className="space-y-10 text-[15px] leading-[1.7] text-[#86868B]">
        <CinematicBlurSection plateau={[0.08, 0.92]}>
          <section className="space-y-3">
            <h2 className="font-sans text-[19px] font-medium tracking-[-0.015em] text-[#F5F5F7]">
              1. Core Privacy Commitment
            </h2>
            <p>
              {SITE_CONFIG.productName}, published by {SITE_CONFIG.companyName}, is engineered as an
              offline-first, strictly local desktop screen recorder and motion editor for Windows.
              We do not operate cloud recording storage, mandatory user accounts, hidden telemetry,
              or advertising trackers. Your screen captures, microphone recordings, webcam streams,
              and exported files remain exclusively on your local computer unless you explicitly
              upload or share them outside the application.
            </p>
          </section>
        </CinematicBlurSection>

        <CinematicBlurSection plateau={[0.08, 0.92]}>
          <section className="space-y-3">
            <h2 className="font-sans text-[19px] font-medium tracking-[-0.015em] text-[#F5F5F7]">
              2. Information Processed Locally on Your Device
            </h2>
            <p>
              All media capture, timeline rendering, automatic zoom calculation, and video export
              tasks run strictly inside your Windows environment:
            </p>
            <ul className="list-disc space-y-2.5 pl-5">
              <li>
                <strong className="font-medium text-[#D1D1D6]">Display &amp; Window Video:</strong>{" "}
                Captured via native Windows Graphics Capture (
                <code className="font-mono text-[#D1D1D6]">wgc-capture</code>) only when you
                explicitly start a recording session.
              </li>
              <li>
                <strong className="font-medium text-[#D1D1D6]">Webcam &amp; Microphone / System Audio:</strong>{" "}
                Accessed only when enabled by you in the recording controls and written directly to
                your chosen local project folder.
              </li>
              <li>
                <strong className="font-medium text-[#D1D1D6]">Cursor Coordinates &amp; Click Events:</strong>{" "}
                Recorded locally alongside your session inside{" "}
                <code className="font-mono text-[#D1D1D6]">{SITE_CONFIG.projectExtension}</code>{" "}
                projects strictly to power smooth pointer interpolation and automatic zoom framing.
                Keystrokes are never logged to external servers.
              </li>
              <li>
                <strong className="font-medium text-[#D1D1D6]">Local Speech Captions:</strong>{" "}
                Optional subtitle transcription runs locally on your PC; voice audio is never
                transmitted to remote servers.
              </li>
              <li>
                <strong className="font-medium text-[#D1D1D6]">Local Preferences:</strong> UI
                settings and language choices are stored locally in your Windows application data
                directory.
              </li>
            </ul>
          </section>
        </CinematicBlurSection>

        <CinematicBlurSection plateau={[0.08, 0.92]}>
          <section className="space-y-3">
            <h2 className="font-sans text-[19px] font-medium tracking-[-0.015em] text-[#F5F5F7]">
              3. Windows &amp; Microsoft Store Permissions
            </h2>
            <p>
              To deliver desktop recording functionality on Windows 10 and Windows 11 (including the
              Microsoft Store MSIX distribution{" "}
              <code className="font-mono text-[#D1D1D6]">{SITE_CONFIG.msStoreProductId}</code>),{" "}
              {SITE_CONFIG.productName} may request access to the following system capabilities only
              when invoked by you:
            </p>
            <ul className="list-disc space-y-2.5 pl-5">
              <li>
                <strong className="font-medium text-[#D1D1D6]">Screen &amp; Window Capture:</strong>{" "}
                Required to record monitors, windows, or custom regions.
              </li>
              <li>
                <strong className="font-medium text-[#D1D1D6]">Microphone &amp; Camera:</strong>{" "}
                Optional permissions used only when you enable voice narration or webcam bubble
                overlays.
              </li>
              <li>
                <strong className="font-medium text-[#D1D1D6]">Local File System Access:</strong>{" "}
                Used strictly to save{" "}
                <code className="font-mono text-[#D1D1D6]">{SITE_CONFIG.projectExtension}</code>{" "}
                workspaces and exported MP4/GIF files to folders you select.
              </li>
            </ul>
          </section>
        </CinematicBlurSection>

        <CinematicBlurSection plateau={[0.08, 0.92]}>
          <section className="space-y-3">
            <h2 className="font-sans text-[19px] font-medium tracking-[-0.015em] text-[#F5F5F7]">
              4. Zero Telemetry, Zero Sale of Data &amp; Website Policy
            </h2>
            <p>
              The {SITE_CONFIG.productName} desktop application collects zero personal data, crash
              dumps containing screen content, or behavioral usage analytics. On our official website
              (<code className="font-mono text-[#D1D1D6]">{SITE_CONFIG.siteUrl}</code>), we do not
              set advertising cookies or sell visitor data. Static downloads link directly to GitHub
              Releases or the Microsoft Store.
            </p>
          </section>
        </CinematicBlurSection>

        <CinematicBlurSection plateau={[0.08, 0.92]}>
          <section className="space-y-3">
            <h2 className="font-sans text-[19px] font-medium tracking-[-0.015em] text-[#F5F5F7]">
              5. Voluntary UPI Donations &amp; Third-Party Links
            </h2>
            <p>
              If you voluntarily support {SITE_CONFIG.productName} through our UPI QR or{" "}
              <code className="font-mono text-[#D1D1D6]">upi://pay</code> links, payment processing
              occurs directly inside your chosen NPCI/UPI banking application (such as GPay,
              PhonePe, Paytm, or BHIM). {SITE_CONFIG.companyName} does not collect or store bank
              account credentials, card numbers, or UPI PINs on this website.
            </p>
          </section>
        </CinematicBlurSection>

        <CinematicBlurSection plateau={[0.08, 0.92]}>
          <section className="space-y-3">
            <h2 className="font-sans text-[19px] font-medium tracking-[-0.015em] text-[#F5F5F7]">
              6. Contact Information
            </h2>
            <p>
              For any privacy questions or Microsoft Store compliance inquiries regarding{" "}
              {SITE_CONFIG.productName}, contact{" "}
              <strong className="font-medium text-[#D1D1D6]">{SITE_CONFIG.founderName}</strong> at{" "}
              <a
                href={SITE_CONFIG.mailtoUrl}
                className="text-[#D1D1D6] underline decoration-white/25 underline-offset-4 hover:text-white"
              >
                {SITE_CONFIG.supportEmail}
              </a>{" "}
              or visit{" "}
              <Link
                href="/support"
                className="text-[#D1D1D6] underline decoration-white/25 underline-offset-4 hover:text-white"
              >
                {SITE_CONFIG.siteUrl}/support
              </Link>
              .
            </p>
          </section>
        </CinematicBlurSection>
      </article>
    </div>
  );
}
