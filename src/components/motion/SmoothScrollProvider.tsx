"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.055,
      wheelMultiplier: 0.62,
      touchMultiplier: 0.92,
      smoothWheel: true,
      syncTouch: false,
      infinite: false,
    });

    lenisRef.current = lenis;

    const onAnchorClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href || !href.includes("#")) return;

      try {
        const resolved = new URL(anchor.href, window.location.href);
        if (
          resolved.origin === window.location.origin &&
          resolved.pathname === window.location.pathname &&
          resolved.hash.length > 1
        ) {
          const el = document.getElementById(resolved.hash.slice(1));
          if (!el) return;
          event.preventDefault();
          lenis.scrollTo(el, {
            offset: -68,
            duration: 1.45,
            easing: (t) => 1 - Math.pow(1 - t, 4),
          });
          window.history.pushState(null, "", resolved.hash);
        }
      } catch {
        // Ignore malformed URLs
      }
    };

    const onPause = () => lenis.stop();
    const onResume = () => lenis.start();

    document.addEventListener("click", onAnchorClick);
    window.addEventListener("ded:lenis-pause", onPause);
    window.addEventListener("ded:lenis-resume", onResume);

    return () => {
      document.removeEventListener("click", onAnchorClick);
      window.removeEventListener("ded:lenis-pause", onPause);
      window.removeEventListener("ded:lenis-resume", onResume);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;

    if (window.location.hash && window.location.hash.length > 1) {
      const id = window.location.hash.slice(1);
      requestAnimationFrame(() => {
        const el = document.getElementById(id);
        if (el) {
          lenis.scrollTo(el, {
            offset: -68,
            duration: 1.25,
            easing: (t) => 1 - Math.pow(1 - t, 4),
          });
        }
      });
      return;
    }

    lenis.scrollTo(0, { immediate: true });
  }, [pathname]);

  return <>{children}</>;
}
