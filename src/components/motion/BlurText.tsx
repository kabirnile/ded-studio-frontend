"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { useMotionCapabilities } from "@/components/motion/useMotionCapabilities";
import { cn } from "@/lib/utils";

interface BlurTextProps {
  text: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  priority?: boolean;
  stagger?: number;
}

interface WordSegment {
  text: string;
  italic: boolean;
}

interface WordToken {
  segments: WordSegment[];
  index: number;
}

export function BlurText({
  text,
  as = "h2",
  className,
  priority = false,
  stagger = 0.05,
}: BlurTextProps) {
  const { reducedMotion } = useMotionCapabilities();

  const words = useMemo<WordToken[]>(() => {
    const rawParts = text.split(/(<em>[\s\S]*?<\/em>)/gi);
    const charRuns: Array<{ text: string; italic: boolean }> = [];

    for (const part of rawParts) {
      if (!part) continue;
      const emMatch = part.match(/^<em>([\s\S]*?)<\/em>$/i);
      if (emMatch) {
        charRuns.push({ text: emMatch[1], italic: true });
      } else {
        charRuns.push({ text: part, italic: false });
      }
    }

    const result: WordToken[] = [];
    let currentSegments: WordSegment[] = [];
    let idx = 0;

    const flushWord = () => {
      if (currentSegments.length > 0) {
        result.push({ segments: currentSegments, index: idx++ });
        currentSegments = [];
      }
    };

    for (const run of charRuns) {
      const pieces = run.text.split(/(\s+)/);
      for (const piece of pieces) {
        if (!piece) continue;
        if (/^\s+$/.test(piece)) {
          flushWord();
        } else {
          currentSegments.push({ text: piece, italic: run.italic });
        }
      }
    }
    flushWord();

    return result;
  }, [text]);

  const Tag = as;

  if (reducedMotion) {
    return (
      <Tag className={className}>
        {words.map((w, i) => (
          <span key={i}>
            {w.segments.map((seg, j) =>
              seg.italic ? <em key={j}>{seg.text}</em> : <span key={j}>{seg.text}</span>
            )}
            {i < words.length - 1 ? " " : ""}
          </span>
        ))}
      </Tag>
    );
  }

  return (
    <Tag className={className}>
      {words.map((w, i) => (
        <span key={i} className="inline">
          <motion.span
            initial={{ opacity: 0, filter: "blur(12px)", y: 16 }}
            {...(priority
              ? { animate: { opacity: 1, filter: "blur(0px)", y: 0 } }
              : {
                  whileInView: { opacity: 1, filter: "blur(0px)", y: 0 },
                  viewport: { once: true, amount: 0.35 },
                })}
            transition={{
              duration: 0.78,
              delay: w.index * stagger,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={cn("inline-block will-change-[transform,opacity,filter]")}
          >
            {w.segments.map((seg, j) =>
              seg.italic ? <em key={j}>{seg.text}</em> : <span key={j}>{seg.text}</span>
            )}
          </motion.span>
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </Tag>
  );
}
