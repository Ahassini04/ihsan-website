import { forwardRef, type HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type GlassCardProps = HTMLAttributes<HTMLDivElement> & {
  intensity?: "low" | "medium" | "high";
};

export const GlassCard = forwardRef<HTMLDivElement, GlassCardProps>(
  ({ className, intensity = "medium", children, ...rest }, ref) => {
    const tintByIntensity = {
      low: "bg-white/[0.02] border-white/[0.06]",
      medium: "bg-white/[0.04] border-white/[0.08]",
      high: "bg-white/[0.06] border-white/[0.12]",
    } as const;

    return (
      <div
        ref={ref}
        className={cn(
          "relative rounded-2xl border backdrop-blur-xl shadow-glass overflow-hidden",
          tintByIntensity[intensity],
          className
        )}
        {...rest}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-300/40 to-transparent"
        />
        {children}
      </div>
    );
  }
);

GlassCard.displayName = "GlassCard";
