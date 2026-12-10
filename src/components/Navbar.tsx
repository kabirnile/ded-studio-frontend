"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Download, Heart, Menu, X } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { MicrosoftStoreIcon, WindowsIcon } from "@/components/Icons";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Features", href: "/#features" },
  { label: "Showcase", href: "/#showcase" },
  { label: "Download", href: "/download" },
  { label: "Support", href: "/support" },
  { label: "Donate ₹50", href: "/donate", highlight: true },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.07] bg-[#050507]/80 backdrop-blur-xl supports-[backdrop-filter]:bg-[#050507]/70">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="group flex min-h-[44px] items-center gap-2.5 rounded-xl pr-2 focus-visible:outline-2 focus-visible:outline-[#6D9EFD]"
        >
          <div className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-[10px] bg-white shadow-[0_2px_12px_rgba(0,82,238,0.28)] ring-1 ring-white/25 transition-transform duration-200 group-hover:scale-105">
            <img
              src="/brand/ded-studio-icon-192.png"
              alt="DED Studio Logo"
              className="h-full w-full object-contain"
              width={36}
              height={36}
            />
          </div>
          <div className="flex items-center gap-2">
            <span className="font-display text-base font-bold tracking-tight text-white sm:text-[17px]">
              DED Studio
            </span>
            <span className="hidden rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] font-medium text-slate-300 sm:inline-flex">
              v{SITE_CONFIG.version}
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
                  item.highlight
                    ? "border border-[#6D9EFD]/25 bg-[#0052EE]/12 text-[#8BB4FF] hover:border-[#6D9EFD]/45 hover:bg-[#0052EE]/20 hover:text-white"
                    : active
                      ? "bg-white/[0.08] text-white"
                      : "text-slate-300 hover:bg-white/[0.06] hover:text-white"
                )}
              >
                {item.highlight && <Heart className="h-3.5 w-3.5 fill-[#6D9EFD]/40 text-[#6D9EFD]" />}
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden items-center gap-2.5 md:flex">
          <a
            href={SITE_CONFIG.msStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-slate-200 transition-all hover:border-white/20 hover:bg-white/[0.09] hover:text-white lg:text-sm"
          >
            <MicrosoftStoreIcon className="h-4 w-4 shrink-0" />
            <span className="hidden lg:inline">Microsoft Store</span>
            <span className="lg:hidden">Store</span>
          </a>
          <a
            href={SITE_CONFIG.exeDownloadUrl}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-[#0052EE] px-4 py-2 text-xs font-semibold text-white shadow-[0_0_24px_rgba(0,82,238,0.45)] transition-all hover:bg-[#2B70FF] hover:shadow-[0_0_28px_rgba(43,112,255,0.6)] active:scale-[0.98] lg:text-sm"
          >
            <WindowsIcon className="h-3.5 w-3.5 shrink-0" />
            <span>Download .exe</span>
          </a>
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 md:hidden">
          <a
            href={SITE_CONFIG.exeDownloadUrl}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#0052EE] px-3.5 py-2 text-xs font-semibold text-white shadow-[0_0_18px_rgba(0,82,238,0.4)] active:scale-95"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download</span>
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-200 transition-colors hover:bg-white/[0.08] active:scale-95"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Slide-Down Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="overflow-hidden border-t border-white/[0.07] bg-[#090A0F]/95 backdrop-blur-2xl md:hidden"
          >
            <div className="space-y-1.5 px-4 py-4">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "flex min-h-[48px] items-center justify-between rounded-xl px-4 text-base font-medium transition-colors",
                    item.highlight
                      ? "border border-[#6D9EFD]/25 bg-[#0052EE]/15 text-[#9CC0FF]"
                      : "text-slate-200 hover:bg-white/[0.06]"
                  )}
                >
                  <span>{item.label}</span>
                  {item.highlight && <Heart className="h-4 w-4 text-[#6D9EFD]" />}
                </Link>
              ))}
              <div className="grid grid-cols-1 gap-2.5 pt-3">
                <a
                  href={SITE_CONFIG.exeDownloadUrl}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#0052EE] px-4 py-3 text-sm font-semibold text-white shadow-[0_0_24px_rgba(0,82,238,0.4)]"
                >
                  <WindowsIcon className="h-4 w-4" />
                  <span>Download for Windows (.exe)</span>
                </a>
                <a
                  href={SITE_CONFIG.msStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/[0.05] px-4 py-3 text-sm font-medium text-slate-200"
                >
                  <MicrosoftStoreIcon className="h-4 w-4" />
                  <span>Get it on Microsoft Store</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
