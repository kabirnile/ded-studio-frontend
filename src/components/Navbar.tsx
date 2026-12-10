"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { SITE_CONFIG } from "@/config/site";
import { AppleButton } from "@/components/ui/AppleButton";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Features", href: "/#features" },
  { label: "Showcase", href: "/#showcase" },
  { label: "Support", href: "/support" },
  { label: "Download", href: "/download" },
] as const;

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/[0.06] bg-black/82 backdrop-blur-xl supports-[backdrop-filter]:bg-black/75">
      <div className="mx-auto flex h-14 max-w-[1260px] items-center justify-between gap-4 px-4 sm:px-6">
        {/* Left: Minimal Brand */}
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="group flex min-h-[40px] items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/70"
        >
          <div className="h-[26px] w-[26px] shrink-0 overflow-hidden rounded-[7px] bg-white transition-transform duration-200 group-hover:scale-[1.03]">
            <img
              src="/brand/ded-studio-logo.png"
              alt="DED Studio Logo"
              className="h-full w-full object-contain"
              width={26}
              height={26}
            />
          </div>
          <span className="font-sans text-[15px] font-medium tracking-[-0.02em] text-[#F5F5F7]">
            DED Studio
          </span>
        </Link>

        {/* Center: Exactly 4 plain text links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "text-[13px] font-normal transition-colors duration-200",
                  active ? "text-white" : "text-[#A1A1A6] hover:text-white"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right: Single compact solid-dark button */}
        <div className="hidden items-center md:flex">
          <AppleButton variant="solid-dark" size="sm" href={SITE_CONFIG.exeDownloadUrl}>
            Download
          </AppleButton>
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 md:hidden">
          <AppleButton variant="solid-dark" size="sm" href={SITE_CONFIG.exeDownloadUrl}>
            Download
          </AppleButton>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-full text-[#F5F5F7] transition-colors hover:bg-white/[0.06] active:scale-95"
          >
            <span
              className={cn(
                "block h-[1.5px] w-4 rounded-full bg-current transition-transform duration-200",
                mobileOpen ? "translate-y-[3.75px] rotate-45" : ""
              )}
            />
            <span
              className={cn(
                "block h-[1.5px] w-4 rounded-full bg-current transition-transform duration-200",
                mobileOpen ? "-translate-y-[3.75px] -rotate-45" : ""
              )}
            />
          </button>
        </div>
      </div>

      {/* Mobile Frosted Pure-Black Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0, filter: "blur(6px)" }}
            animate={{ opacity: 1, height: "auto", filter: "blur(0px)" }}
            exit={{ opacity: 0, height: 0, filter: "blur(6px)" }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-white/[0.06] bg-black/95 backdrop-blur-2xl md:hidden"
          >
            <div className="space-y-1 px-4 py-5">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[48px] items-center rounded-xl px-3 text-[16px] font-normal text-[#D1D1D6] transition-colors hover:bg-white/[0.05] hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
              <div className="mt-4 flex flex-col gap-2 border-t border-white/[0.06] pt-4">
                <a
                  href={SITE_CONFIG.msStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center rounded-xl px-3 text-[14px] text-[#86868B] transition-colors hover:text-white"
                >
                  Microsoft Store
                </a>
                <Link
                  href="/donate"
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center rounded-xl px-3 text-[14px] text-[#86868B] transition-colors hover:text-white"
                >
                  Support DED Studio
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
