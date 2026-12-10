"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Maximize2, Pause, Play, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface SmartVideoProps {
  src: string;
  poster?: string;
  ariaLabel: string;
  className?: string;
  videoClassName?: string;
  showToggle?: boolean;
  expandable?: boolean;
  priority?: boolean;
  aspectClass?: string;
  radiusClass?: string;
}

export function SmartVideo({
  src,
  poster,
  ariaLabel,
  className,
  videoClassName,
  showToggle = true,
  expandable = true,
  priority = false,
  aspectClass,
  radiusClass = "rounded-[22px] sm:rounded-[30px] lg:rounded-[34px]",
}: SmartVideoProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(priority);
  const [userPaused, setUserPaused] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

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
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [userPaused, src]);

  useEffect(() => {
    if (!lightboxOpen) return;

    window.dispatchEvent(new Event("ded:lenis-pause"));
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.dispatchEvent(new Event("ded:lenis-resume"));
    };
  }, [lightboxOpen]);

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
    <>
      <div
        ref={containerRef}
        className={cn(
          "group relative w-full overflow-hidden bg-black",
          radiusClass,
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
          style={{ border: "none", outline: "none", boxShadow: "none" }}
          className={cn(
            "block w-full select-none object-cover",
            aspectClass ? "h-full" : "h-auto",
            radiusClass,
            videoClassName
          )}
        />

        {(showToggle || expandable) && (
          <div className="absolute bottom-3 right-3 z-10 flex items-center gap-1.5 sm:bottom-4 sm:right-4">
            {expandable && (
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label={`Expand ${ariaLabel}`}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-black/45 text-white/85 backdrop-blur-md transition-all duration-200 hover:scale-105 hover:bg-black/75 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/70 active:scale-95 sm:h-9 sm:w-9 sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100"
              >
                <Maximize2 className="h-3.5 w-3.5" />
              </button>
            )}
            {showToggle && (
              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? `Pause ${ariaLabel}` : `Play ${ariaLabel}`}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-black/45 text-white/90 backdrop-blur-md transition-all duration-200 hover:scale-105 hover:bg-black/75 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/70 active:scale-95 sm:h-9 sm:w-9"
              >
                {isPlaying ? (
                  <Pause className="h-3.5 w-3.5 fill-current" />
                ) : (
                  <Play className="h-3.5 w-3.5 translate-x-[1px] fill-current" />
                )}
              </button>
            )}
          </div>
        )}
      </div>

      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {lightboxOpen && (
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label={ariaLabel}
                data-lenis-prevent
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => setLightboxOpen(false)}
                className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-2xl sm:p-8"
              >
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  aria-label="Close expanded video"
                  className="fixed right-4 top-4 z-[102] flex h-11 w-11 items-center justify-center rounded-full bg-[#141416] border border-white/[0.16] text-white/90 transition-colors hover:bg-[#1E1E22] hover:text-white sm:right-6 sm:top-6"
                >
                  <X className="h-5 w-5" />
                </button>

                <motion.div
                  initial={{ opacity: 0, scale: 0.93, filter: "blur(12px)" }}
                  animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                  exit={{ opacity: 0, scale: 0.95, filter: "blur(8px)" }}
                  transition={{ type: "spring", stiffness: 260, damping: 28 }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative w-full max-w-[1340px] overflow-hidden rounded-[22px] sm:rounded-[32px] bg-black"
                >
                  <video
                    src={src}
                    poster={poster}
                    autoPlay
                    muted
                    loop
                    playsInline
                    controls
                    aria-label={ariaLabel}
                    style={{ border: "none", outline: "none", boxShadow: "none" }}
                    className="block max-h-[85vh] w-full object-contain rounded-[22px] sm:rounded-[32px]"
                  />
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
