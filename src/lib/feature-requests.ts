export type FeatureLabel =
  | "feature"
  | "bug"
  | "improvement"
  | "ui"
  | "content"
  | "performance";

export type FeatureStatus =
  | "considering"
  | "in-progress"
  | "completed"
  | "declined";

export type SortMode = "top" | "new";

export type FeatureComment = {
  id: string;
  body: string;
  username: string;
  anonymous: boolean;
  isAdmin: boolean;
  createdAt: string;
  parentId?: string;
};

export type FeatureRequest = {
  id: string;
  title: string;
  body: string;
  label: FeatureLabel;
  status: FeatureStatus;
  username: string;
  email?: string;
  anonymous: boolean;
  votes: number;
  comments: FeatureComment[];
  createdAt: string;
};

export const LABELS: { value: FeatureLabel; name: string; tone: string }[] = [
  { value: "feature", name: "Feature", tone: "from-gold-300/30 to-gold-500/20 text-gold-100 border-gold-300/40" },
  { value: "bug", name: "Bug", tone: "from-rose-400/25 to-rose-500/15 text-rose-100 border-rose-400/40" },
  { value: "improvement", name: "Improvement", tone: "from-emerald-300/25 to-emerald-500/15 text-emerald-100 border-emerald-300/40" },
  { value: "ui", name: "Design", tone: "from-fuchsia-300/25 to-fuchsia-500/15 text-fuchsia-100 border-fuchsia-300/40" },
  { value: "content", name: "Content", tone: "from-sky-300/25 to-sky-500/15 text-sky-100 border-sky-300/40" },
  { value: "performance", name: "Performance", tone: "from-amber-300/25 to-amber-500/15 text-amber-100 border-amber-300/40" },
];

export const STATUS_META: Record<
  FeatureStatus,
  { name: string; description: string; tone: string; dot: string }
> = {
  considering: {
    name: "Considering",
    description: "Ideas we're weighing — your votes help us prioritize.",
    tone: "border-white/10 bg-white/[0.03]",
    dot: "bg-white/40",
  },
  "in-progress": {
    name: "In Progress",
    description: "Actively being built into the next release.",
    tone: "border-gold-300/30 bg-gold-300/[0.04]",
    dot: "bg-gold-300",
  },
  completed: {
    name: "Shipped",
    description: "Live in the App Store — thank you for shaping Ihsan.",
    tone: "border-emerald-300/25 bg-emerald-300/[0.03]",
    dot: "bg-emerald-300",
  },
  declined: {
    name: "Not Planned",
    description: "Out of scope for now.",
    tone: "border-white/5 bg-white/[0.02]",
    dot: "bg-white/20",
  },
};

export const PAGE_SIZE = 6;

export function getLabel(value: FeatureLabel) {
  return LABELS.find((l) => l.value === value) ?? LABELS[0];
}
