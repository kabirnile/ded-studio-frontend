"use client";

import { useEffect, useState } from "react";

export function useMotionCapabilities() {
  const [caps, setCaps] = useState({ isMobile: false, reducedMotion: false });

  useEffect(() => {
    const mobMq = window.matchMedia("(max-width: 767px)");
    const redMq = window.matchMedia("(prefers-reduced-motion: reduce)");

    const update = () => {
      setCaps({
        isMobile: mobMq.matches,
        reducedMotion: redMq.matches,
      });
    };

    update();
    mobMq.addEventListener("change", update);
    redMq.addEventListener("change", update);
    return () => {
      mobMq.removeEventListener("change", update);
      redMq.removeEventListener("change", update);
    };
  }, []);

  return caps;
}
