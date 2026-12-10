"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useMotionCapabilities } from "@/components/motion/useMotionCapabilities";

export function ScrollProgressBar() {
  const { reducedMotion } = useMotionCapabilities();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001,
  });

  if (reducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed left-0 right-0 top-0 z-[60] h-[1.5px] origin-left bg-white/45 will-change-transform"
    />
  );
}
