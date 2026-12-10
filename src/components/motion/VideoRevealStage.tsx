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

interface VideoRevealStageProps {
  children: ReactNode;
  className?: string;
  priority?: boolean;
  parallax?: boolean;
}

export function VideoRevealStage({
  children,
  className,
  priority = false,
  parallax = true,
}: VideoRevealStageProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const { isMobile, reducedMotion } = useMotionCapabilities();

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 24,
    mass: 0.55,
  });

  const enterBlur = isMobile ? 5 : 14;
  const exitBlur = isMobile ? 5 : 12;

  const scale = useTransform(smoothProgress, [0, 0.26, 0.82, 1], [0.935, 1, 1, 0.965]);
  const opacity = useTransform(smoothProgress, [0, 0.24, 0.82, 1], [0.12, 1, 1, 0.16]);
  const blurPx = useTransform(
    smoothProgress,
    [0, 0.26, 0.82, 1],
    [priority ? 0 : enterBlur, 0, 0, exitBlur]
  );
  const brightness = useTransform(
    smoothProgress,
    [0, 0.26, 0.82, 1],
    [priority ? 1 : 0.72, 1, 1, 0.78]
  );
  const yRange =
    parallax && !isMobile ? [36, 14, -14, -30] : [28, 0, 0, -22];
  const y = useTransform(
    smoothProgress,
    [0, 0.26, 0.82, 1],
    priority ? [0, 0, -8, -28] : yRange
  );

  const filter = useMotionTemplate`blur(${blurPx}px) brightness(${brightness})`;

  if (reducedMotion) {
    return (
      <div ref={stageRef} className={className}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      ref={stageRef}
      style={{ scale, opacity, y, filter }}
      className={cn("will-change-[transform,opacity,filter]", className)}
    >
      {priority ? (
        <motion.div
          initial={{ opacity: 0.35, scale: 0.97, filter: "blur(8px) brightness(0.8)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px) brightness(1)" }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          {children}
        </motion.div>
      ) : (
        children
      )}
    </motion.div>
  );
}
