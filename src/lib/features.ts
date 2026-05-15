import type { LucideIcon } from "lucide-react";
import {
  BookOpenText,
  Compass,
  HeartHandshake,
  Moon,
  Sparkles,
  Sunrise,
} from "lucide-react";

export type Feature = {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

// TEMP feature data — replace with real features once finalized.
export const FEATURES: Feature[] = [
  {
    id: "prayer",
    title: "Prayer Tracker",
    description:
      "Stay consistent with your daily prayers through a beautifully simple tracker.",
    icon: Sunrise,
  },
  {
    id: "quran",
    title: "Quran Companion",
    description:
      "Read, reflect, and bookmark verses with elegant typography and translations.",
    icon: BookOpenText,
  },
  {
    id: "qibla",
    title: "Qibla Compass",
    description:
      "Find direction wherever you are with a precision compass and smooth haptics.",
    icon: Compass,
  },
  {
    id: "duas",
    title: "Daily Du'as",
    description:
      "Curated supplications for every moment, with audio and beautiful Arabic script.",
    icon: HeartHandshake,
  },
  {
    id: "night",
    title: "Night Mode",
    description:
      "A focused, distraction-free interface for late-night reflection and dhikr.",
    icon: Moon,
  },
  {
    id: "ihsan",
    title: "Mindful Reminders",
    description:
      "Gentle nudges throughout the day to refocus your intention and presence.",
    icon: Sparkles,
  },
];
