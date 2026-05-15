"use client";

import { forwardRef, useRef, type ReactNode, type MouseEvent } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

// Modern interactive button with:
//  - Animated rotating conic-gradient border (luminous edge)
//  - Glassy translucent surface with backdrop blur and inset highlight
//  - Cursor-follow spotlight that lights up on hover
//  - Subtle lift on hover, smooth scale, top hairline highlight
//
// Renders as <a> when href is provided, otherwise <button>.

type Size = "sm" | "md" | "lg";
type Tone = "gold" | "neutral";

type CommonProps = {
  size?: Size;
  tone?: Tone;
  spin?: boolean; // animated rotating conic border. Default: false.
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  children: ReactNode;
  className?: string;
};

type AnchorProps = CommonProps & {
  href: string;
  external?: boolean;
  onClick?: (e: MouseEvent<HTMLAnchorElement>) => void;
};

type ButtonProps = CommonProps & {
  href?: undefined;
  type?: "button" | "submit";
  onClick?: (e: MouseEvent<HTMLButtonElement>) => void;
};

type Props = AnchorProps | ButtonProps;

const SIZE_CLASSES: Record<Size, { box: string; pad: string }> = {
  sm: { box: "h-9 text-sm rounded-lg", pad: "px-4" },
  md: { box: "h-11 text-sm rounded-xl", pad: "px-5" },
  lg: { box: "h-12 text-[15px] rounded-xl", pad: "px-6" },
};

const CONIC_BG: Record<Tone, string> = {
  gold:
    "conic-gradient(from var(--angle), rgba(247,233,182,0) 0deg, rgba(247,233,182,0) 200deg, rgba(247,233,182,0.45) 280deg, rgba(220,179,59,1) 340deg, rgba(247,233,182,0) 360deg)",
  neutral:
    "conic-gradient(from var(--angle), rgba(255,255,255,0) 0deg, rgba(255,255,255,0) 220deg, rgba(255,255,255,0.35) 300deg, rgba(255,255,255,0.9) 350deg, rgba(255,255,255,0) 360deg)",
};

const SPOT_BG: Record<Tone, string> = {
  gold:
    "radial-gradient(240px circle at var(--mx,50%) var(--my,50%), rgba(247,233,182,0.22), transparent 65%)",
  neutral:
    "radial-gradient(240px circle at var(--mx,50%) var(--my,50%), rgba(255,255,255,0.16), transparent 65%)",
};

const TONE_TEXT: Record<Tone, string> = {
  gold: "text-gold-50",
  neutral: "text-white",
};

// Static-border styling (no spin). Border + at-rest glow + intensified hover glow.
const STATIC_TONE: Record<Tone, string> = {
  gold:
    "border border-gold-300/40 shadow-[0_0_22px_-8px_rgba(220,179,59,0.45)] hover:border-gold-200/70 hover:shadow-[0_0_48px_-4px_rgba(220,179,59,0.85)]",
  neutral:
    "border border-white/15 shadow-[0_0_22px_-10px_rgba(255,255,255,0.25)] hover:border-white/30 hover:shadow-[0_0_44px_-6px_rgba(255,255,255,0.35)]",
};

export const GlassButton = forwardRef<HTMLElement, Props>(function GlassButton(
  props,
  ref
) {
  const {
    size = "md",
    tone = "gold",
    spin = false,
    leftIcon,
    rightIcon,
    children,
    className,
  } = props;

  const rootRef = useRef<HTMLElement>(null);

  const onMove = (e: { clientX: number; clientY: number }) => {
    const el = rootRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  const sizeClasses = SIZE_CLASSES[size];

  const classes = cn(
    "group relative inline-flex items-center justify-center overflow-hidden isolate",
    "font-semibold transition-[transform,box-shadow,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
    "hover:-translate-y-0.5 active:translate-y-0",
    sizeClasses.box,
    TONE_TEXT[tone],
    // Static glass styling when not spinning — applied directly to the outer element.
    !spin && "bg-ink-900/75 backdrop-blur-xl",
    !spin && STATIC_TONE[tone],
    className
  );

  const inner = (
    <>
      {spin ? (
        <>
          {/* Rotating conic-gradient border */}
          <span
            aria-hidden
            className="absolute inset-0 rounded-[inherit] animate-[glass-spin_6s_linear_infinite]"
            style={{ background: CONIC_BG[tone] }}
          />
          {/* Glassy inner surface — leaves a 1px gap for the conic border to show */}
          <span
            aria-hidden
            className="absolute inset-px rounded-[inherit] bg-ink-900/75 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.10)]"
          />
        </>
      ) : (
        <span
          aria-hidden
          className="absolute inset-0 rounded-[inherit] shadow-[inset_0_1px_0_rgba(255,255,255,0.10)]"
        />
      )}
      {/* Cursor-follow spotlight (brighter on hover, intensifies the glow) */}
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute rounded-[inherit] opacity-0 group-hover:opacity-100 transition-opacity duration-300",
          spin ? "inset-px" : "inset-0"
        )}
        style={{ background: SPOT_BG[tone] }}
      />
      {/* Top hairline highlight */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-3 top-px h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"
      />
      {/* Content */}
      <span
        className={cn(
          "relative z-10 inline-flex items-center gap-2 whitespace-nowrap",
          sizeClasses.pad
        )}
      >
        {leftIcon ? <span className="shrink-0">{leftIcon}</span> : null}
        <span>{children}</span>
        {rightIcon ? <span className="shrink-0">{rightIcon}</span> : null}
      </span>
    </>
  );

  if ("href" in props && props.href !== undefined) {
    const { href, external, onClick } = props;
    const isExternal = external ?? href.startsWith("http");
    return (
      <motion.a
        ref={(node) => {
          rootRef.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) (ref as React.MutableRefObject<HTMLElement | null>).current = node;
        }}
        href={href}
        onClick={onClick}
        onMouseMove={onMove}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
        whileTap={{ scale: 0.97 }}
        className={classes}
      >
        {inner}
      </motion.a>
    );
  }

  const { type = "button", onClick } = props as ButtonProps;
  return (
    <motion.button
      ref={(node) => {
        rootRef.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) (ref as React.MutableRefObject<HTMLElement | null>).current = node;
      }}
      type={type}
      onClick={onClick}
      onMouseMove={onMove}
      whileTap={{ scale: 0.97 }}
      className={classes}
    >
      {inner}
    </motion.button>
  );
});
