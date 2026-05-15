import type { LucideIcon } from "lucide-react";
import { Compass, Hammer, Rocket, Sparkles, Users } from "lucide-react";

export type TimelineEntry = {
  id: string;
  date: string;
  title: string;
  body: string;
  icon: LucideIcon;
  image?: string;
};

// TEMP — placeholder story. Replace with real milestones.
export const TIMELINE: TimelineEntry[] = [
  {
    id: "spark",
    date: "Winter 2023",
    title: "A first sketch",
    body: "A quiet idea: build the kind of app you'd want to keep open during the small, sacred moments of the day.",
    icon: Sparkles,
  },
  {
    id: "build",
    date: "Spring 2024",
    title: "Hands on the craft",
    body: "Months of careful design, prototyping, and rebuilding from scratch — chasing a feel, not just a feature list.",
    icon: Hammer,
  },
  {
    id: "beta",
    date: "Summer 2024",
    title: "Closed beta",
    body: "Hundreds of testers brought Ihsan into their days and quietly shaped what it would become.",
    icon: Users,
  },
  {
    id: "launch",
    date: "Fall 2024",
    title: "Launch on the App Store",
    body: "Ihsan opened to the world — a small, intentional companion for the long path.",
    icon: Rocket,
  },
  {
    id: "now",
    date: "Today",
    title: "Walking forward",
    body: "Listening, refining, and adding only what serves the path. The story is just beginning.",
    icon: Compass,
  },
];
