"use client";

import { useRef, type ReactNode } from "react";
import {
  motion,
  useMotionTemplate,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useMotionCapabilities } from "@/components/motion/useMotionCapabilities";
import { cn } from "@/lib/utils";

interface CinematicBlurSectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  plateau?: [number, number];
}

export function CinematicBlurSection({
  children,
  className,
  id,
  plateau = [0.2, 0.8],
}: CinematicBlurSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { isMobile, reducedMotion } = useMotionCapabilities();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 105,
    damping: 26,
    mass: 0.5,
  });

  const [pStart, pEnd] = plateau;
  const maxEnterBlur = isMobile ? 5.5 : 14;
  const maxExitBlur = isMobile ? 5.5 : 13;
  const enterY = isMobile ? 28 : 44;
  const exitY = isMobile ? -20 : -34;

  const opacity = useTransform(smoothProgress, [0, pStart, pEnd, 1], [0.06, 1, 1, 0.12]);
  const y = useTransform(smoothProgress, [0, pStart, pEnd, 1], [enterY, 0, 0, exitY]);
  const scale = useTransform(smoothProgress, [0, pStart, pEnd, 1], [0.965, 1, 1, 0.97]);
  const blurPx = useTransform(
    smoothProgress,
    [0, pStart, pEnd, 1],
    [maxEnterBlur, 0, 0, maxExitBlur]
  );
  const filter = useMotionTemplate`blur(${blurPx}px)`;

  if (reducedMotion) {
    return (
      <div id={id} ref={ref} className={className}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      id={id}
      ref={ref}
      style={{ opacity, y, scale, filter }}
      className={cn("will-change-[transform,opacity,filter]", className)}
    >
      {children}
    </motion.div>
  );
}
