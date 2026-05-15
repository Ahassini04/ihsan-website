"use client";

import { SITE } from "@/lib/constants";
import { AppleLogo } from "@/components/ui/AppleLogo";
import { GlassButton } from "@/components/ui/GlassButton";

type Props = {
  className?: string;
  size?: "sm" | "md" | "lg";
  label?: string;
  spin?: boolean;
};

export function DownloadButton({
  className,
  size = "md",
  label = "Download on the App Store",
  spin = false,
}: Readonly<Props>) {
  return (
    <GlassButton
      href={SITE.appStoreUrl}
      external
      size={size}
      tone="gold"
      spin={spin}
      className={className}
      leftIcon={<AppleLogo className="h-[18px] w-[18px] -mt-0.5" />}
    >
      {label}
    </GlassButton>
  );
}
