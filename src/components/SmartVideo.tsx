"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";

interface SmartVideoProps {
  src: string;
  poster?: string;
  ariaLabel: string;
  className?: string;
  videoClassName?: string;
  showToggle?: boolean;
  priority?: boolean;
  aspectClass?: string;
}

export function SmartVideo({
  src,
  poster,
  ariaLabel,
  className,
  videoClassName,
  showToggle = true,
  priority = false,
  aspectClass = "aspect-video",
}: SmartVideoProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(priority);
  const [userPaused, setUserPaused] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    const video = videoRef.current;
    if (!el || !video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!video) return;
        if (entry.isIntersecting && !userPaused) {
          const playPromise = video.play();
          if (playPromise !== undefined) {
            playPromise
              .then(() => setIsPlaying(true))
              .catch(() => setIsPlaying(false));
          }
        } else {
          video.pause();
          setIsPlaying(false);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [userPaused, src]);

  // Reset play state cleanly when src changes in interactive feature switchers
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.load();
    if (!userPaused) {
      const p = video.play();
      if (p !== undefined) {
        p.then(() => setIsPlaying(true)).catch(() => {});
      }
    }
  }, [src, userPaused]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      setUserPaused(false);
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      setUserPaused(true);
      video.pause();
      setIsPlaying(false);
    }
  };

  return (
    <div
      ref={containerRef}
      className={cn(
        "group relative overflow-hidden bg-[#0a0b10]",
        aspectClass,
        className
      )}
    >
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        autoPlay={priority}
        muted
        loop
        playsInline
        preload={priority ? "auto" : "metadata"}
        aria-label={ariaLabel}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        className={cn("h-full w-full object-cover", videoClassName)}
      />

      {showToggle && (
        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? `Pause ${ariaLabel}` : `Play ${ariaLabel}`}
          className="absolute bottom-3 right-3 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-neutral-900/70 text-white/95 shadow-lg backdrop-blur-md transition-all duration-200 hover:scale-105 hover:border-white/30 hover:bg-neutral-800/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D9EFD] active:scale-95"
        >
          {isPlaying ? (
            <Pause className="h-4 w-4 fill-current" />
          ) : (
            <Play className="h-4 w-4 translate-x-[1px] fill-current" />
          )}
        </button>
      )}
    </div>
  );
}
