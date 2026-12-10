import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";
import { GitHubIcon, XSocialIcon } from "@/components/Icons";

const FOOTER_COLUMNS = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "/#features" },
      { label: "Demo Showcase", href: "/#showcase" },
      { label: "Studio Playground", href: "/#playground" },
      { label: "Why DED Studio", href: "/#why-ded-studio" },
      { label: "Changelog", href: "/changelog" },
    ],
  },
  {
    title: "Downloads",
    links: [
      { label: "Download Center", href: "/download" },
      { label: "Windows Installer (.exe)", href: SITE_CONFIG.exeDownloadUrl, external: true },
      { label: "Microsoft Store", href: SITE_CONFIG.msStoreUrl, external: true },
      { label: "SHA-256 Checksums", href: "/download#checksums" },
      { label: "Source Code (GitHub)", href: SITE_CONFIG.appRepoUrl, external: true },
    ],
  },
  {
    title: "Support & Donate",
    links: [
      { label: "Support & Help", href: "/support" },
      { label: "Report an Issue", href: SITE_CONFIG.issuesUrl, external: true },
      { label: "Donate ₹50 via UPI", href: "/donate" },
      { label: `Follow ${SITE_CONFIG.xHandle}`, href: SITE_CONFIG.xUrl, external: true },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
      { label: "GNU AGPL-3.0 License", href: "/terms#license" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-white/[0.07] bg-[#040406] text-slate-400">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="space-y-5 lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl bg-white shadow-md ring-1 ring-white/20">
                <img
                  src="/brand/ded-studio-icon-192.png"
                  alt="DED Studio Logo"
                  className="h-full w-full object-contain"
                  width={40}
                  height={40}
                />
              </div>
              <div>
                <div className="font-display text-lg font-bold tracking-tight text-white">
                  DED Studio
                </div>
                <div className="text-xs text-slate-400">by {SITE_CONFIG.companyName}</div>
              </div>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-slate-400">
              Beautiful screen recordings for Windows, in minutes. Native capture, automatic zoom,
              silky cursor motion, dynamic webcam bubbles, and watermark-free 4K 60fps exports.
            </p>
            <div className="flex items-center gap-3">
              <a
                href={SITE_CONFIG.xUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Kabir Hussain on X"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 transition-colors hover:border-white/20 hover:bg-white/[0.08] hover:text-white"
              >
                <XSocialIcon className="h-4 w-4" />
              </a>
              <a
                href={SITE_CONFIG.appRepoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="DED Studio on GitHub"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 transition-colors hover:border-white/20 hover:bg-white/[0.08] hover:text-white"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>
              <Link
                href="/donate"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#6D9EFD]/25 bg-[#0052EE]/12 px-3.5 text-xs font-medium text-[#9CC0FF] transition-colors hover:border-[#6D9EFD]/45 hover:bg-[#0052EE]/20 hover:text-white"
              >
                Support with ₹50 UPI
              </Link>
            </div>
          </div>

          {/* 4 Navigation Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title} className="space-y-3.5">
                <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-white">
                  {col.title}
                </h3>
                <ul className="space-y-2.5 text-sm">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      {link.external ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[28px] items-center text-slate-400 transition-colors hover:text-white"
                        >
                          {link.label}
                        </a>
                      ) : (
                        <Link
                          href={link.href}
                          className="inline-flex min-h-[28px] items-center text-slate-400 transition-colors hover:text-white"
                        >
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Copyright & Metadata Bar */}
        <div className="mt-14 flex flex-col gap-4 border-t border-white/[0.07] pt-8 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 {SITE_CONFIG.companyName} Built by {SITE_CONFIG.founderName}. Licensed under{" "}
            {SITE_CONFIG.license}.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span>100% Local-First · Zero Watermarks</span>
            <span>Format: {SITE_CONFIG.projectExtension}</span>
            <Link href="/privacy" className="hover:text-slate-300">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-slate-300">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
