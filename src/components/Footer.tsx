import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";

const FOOTER_COLUMNS = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "/#features" },
      { label: "Showcase", href: "/#showcase" },
      { label: "Download", href: "/download" },
      { label: "Changelog", href: "/changelog" },
      { label: "Donate ₹50", href: "/donate" },
    ],
  },
  {
    title: "Open Source & Links",
    links: [
      { label: "GitHub Repository", href: SITE_CONFIG.appRepoUrl, external: true },
      { label: "Report a Bug", href: SITE_CONFIG.issuesUrl, external: true },
      { label: `Follow on X (${SITE_CONFIG.xHandle})`, href: SITE_CONFIG.xUrl, external: true },
      { label: "Microsoft Store", href: SITE_CONFIG.msStoreUrl, external: true },
    ],
  },
  {
    title: "Legal & Support",
    links: [
      { label: "Support", href: "/support" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
      {
        label: "AGPL-3.0 License",
        href: `${SITE_CONFIG.appRepoUrl}/blob/main/LICENSE`,
        external: true,
      },
    ],
  },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-black text-[#86868B]">
      <div className="mx-auto max-w-[1220px] px-4 py-14 sm:px-6 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="space-y-4 lg:col-span-5">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <div className="h-7 w-7 overflow-hidden rounded-[7px] bg-white">
                <img
                  src="/brand/ded-studio-logo.png"
                  alt="DED Studio Logo"
                  className="h-full w-full object-contain"
                  width={28}
                  height={28}
                />
              </div>
              <span className="font-sans text-[15px] font-medium tracking-[-0.02em] text-[#F5F5F7]">
                DED Studio
              </span>
            </Link>

            <p className="max-w-sm text-[14px] leading-[1.6] text-[#86868B]">
              Built by {SITE_CONFIG.companyName} Local-first Windows screen recording, automatic
              zoom, silky cursor animation, and watermark-free 4K 60fps exports.
            </p>

            <div className="space-y-1 text-[13px]">
              <p className="text-[#5C5C61]">© 2026 {SITE_CONFIG.companyName}</p>
              <p>
                Contact:{" "}
                <a
                  href={SITE_CONFIG.mailtoUrl}
                  className="text-[#D1D1D6] underline decoration-white/20 underline-offset-4 transition-colors hover:text-white hover:decoration-white/60"
                >
                  {SITE_CONFIG.supportEmail}
                </a>
              </p>
            </div>
          </div>

          {/* 3 Navigation Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title} className="space-y-3.5">
                <h3 className="text-[12px] font-medium tracking-[0.02em] text-[#F5F5F7]">
                  {col.title}
                </h3>
                <ul className="space-y-2.5 text-[13px]">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      {"external" in link && link.external ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[28px] items-center text-[#86868B] transition-colors hover:text-[#F5F5F7]"
                        >
                          {link.label}
                        </a>
                      ) : (
                        <Link
                          href={link.href}
                          className="inline-flex min-h-[28px] items-center text-[#86868B] transition-colors hover:text-[#F5F5F7]"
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
      </div>
    </footer>
  );
}
