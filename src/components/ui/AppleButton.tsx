"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "solid-dark" | "quiet-dark" | "light";
type ButtonSize = "sm" | "md" | "lg";

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
}

interface AnchorProps extends BaseProps {
  href: string;
  external?: boolean;
  onClick?: () => void;
}

interface NativeButtonProps extends BaseProps {
  href?: never;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  disabled?: boolean;
}

export type AppleButtonProps = AnchorProps | NativeButtonProps;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  "solid-dark":
    "bg-[#141416] text-[#F5F5F7] border border-white/[0.18] shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] hover:bg-[#1E1E22] hover:border-white/[0.32] hover:text-white",
  "quiet-dark":
    "bg-[#09090B] text-[#D1D1D6] border border-white/[0.11] hover:bg-[#141417] hover:border-white/[0.24] hover:text-white",
  light:
    "bg-[#F5F5F7] text-black border border-transparent hover:bg-white",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "h-8 px-3.5 text-[13px] gap-1.5",
  md: "h-10 sm:h-11 px-5 text-[14px] gap-2",
  lg: "h-11 px-6 text-[14px] gap-2.5",
};

export function AppleButton(props: AppleButtonProps) {
  const {
    variant = "solid-dark",
    size = "md",
    className,
    children,
    ariaLabel,
  } = props;

  const sharedClasses = cn(
    "group relative inline-flex items-center justify-center overflow-hidden rounded-full font-medium tracking-[-0.01em] whitespace-nowrap select-none",
    "transition-[background-color,border-color,color,transform] duration-[260ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
    "active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60",
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className
  );

  const sheen = variant !== "light" && (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -translate-x-full bg-[linear-gradient(110deg,transparent_20%,rgba(255,255,255,0.09)_50%,transparent_80%)] transition-transform duration-[750ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-full"
    />
  );

  const content = (
    <>
      {sheen}
      <span className="relative z-10 inline-flex items-center justify-center gap-2">
        {children}
      </span>
    </>
  );

  if ("href" in props && typeof props.href === "string") {
    const { href, external, onClick } = props;
    const isExternalOrProtocol =
      external ||
      href.startsWith("http://") ||
      href.startsWith("https://") ||
      href.startsWith("mailto:") ||
      href.startsWith("upi://") ||
      href.startsWith("ms-windows-store://");

    if (isExternalOrProtocol) {
      return (
        <a
          href={href}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
          onClick={onClick}
          aria-label={ariaLabel}
          className={sharedClasses}
        >
          {content}
        </a>
      );
    }

    return (
      <Link href={href} onClick={onClick} aria-label={ariaLabel} className={sharedClasses}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={props.type ?? "button"}
      onClick={props.onClick}
      disabled={props.disabled}
      aria-label={ariaLabel}
      className={sharedClasses}
    >
      {content}
    </button>
  );
}
