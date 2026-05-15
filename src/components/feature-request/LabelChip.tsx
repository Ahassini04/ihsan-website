import { cn } from "@/lib/cn";
import { getLabel, type FeatureLabel } from "@/lib/feature-requests";

export function LabelChip({
  label,
  className,
}: {
  label: FeatureLabel;
  className?: string;
}) {
  const meta = getLabel(label);
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border bg-gradient-to-br px-2.5 py-0.5 text-[11px] font-medium tracking-wide uppercase",
        meta.tone,
        className
      )}
    >
      {meta.name}
    </span>
  );
}
