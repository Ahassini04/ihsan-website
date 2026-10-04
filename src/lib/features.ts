import type { LucideIcon } from "lucide-react";
import {
  CalendarDays,
  ChartPie,
  Clock,
  Compass,
  HeartHandshake,
  BellRing,
  LayoutGrid,
  Sparkles,
} from "lucide-react";

export type Feature = {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  /** Dark-mode screenshots under /public. More than one cross-fade in turn. */
  screenshots: string[];
};

export const FEATURES: Feature[] = [
  {
    id: "prayer",
    title: "Prayer Times",
    description:
      "Today's prayers at a glance, with the next one counting down and the Hijri date alongside.",
    icon: Clock,
    screenshots: ["/screenshots/prayer.webp"],
  },
  {
    id: "widgets",
    title: "Widgets",
    description:
      "Prayer times on your Home Screen and Lock Screen, with the next prayer counting down, without opening the app.",
    icon: LayoutGrid,
    screenshots: ["/screenshots/widgets-home.webp", "/screenshots/widgets-lock.webp"],
  },
  {
    id: "notifications",
    title: "Notifications",
    description:
      "An adhan or gentle alert at each prayer time, with a reminder of its Sunnah prayers, plus optional reminders before or after.",
    icon: BellRing,
    screenshots: ["/screenshots/notification.webp"],
  },
  {
    id: "tracker",
    title: "Prayer Tracker",
    description:
      "Mark each prayer as jamā'ah, prayed, missed, or exempt, and see your week add up in simple charts.",
    icon: ChartPie,
    screenshots: ["/screenshots/tracker.webp"],
  },
  {
    id: "qibla",
    title: "Qibla Compass",
    description:
      "Find the direction of the Kaaba anywhere, with haptics that tell you when you're facing it.",
    icon: Compass,
    screenshots: ["/screenshots/qibla.webp"],
  },
  {
    id: "duas",
    title: "Dua & Adhkar",
    description:
      "Adhkar and duas for every moment, with translation and transliteration. Each word lights up as it's recited, and Auto Play reads a whole category.",
    icon: HeartHandshake,
    screenshots: ["/screenshots/duas.webp"],
  },
  {
    id: "names",
    title: "99 Names of Allah",
    description:
      "Learn and reflect on each of the 99 Names, with their meanings. Swipe through them or search.",
    icon: Sparkles,
    screenshots: ["/screenshots/names.webp"],
  },
  {
    id: "calendar",
    title: "Hijri Calendar",
    description:
      "Hijri dates alongside the Gregorian month, with prayer times, midnight, and the last third of the night for any day.",
    icon: CalendarDays,
    screenshots: ["/screenshots/calendar.webp"],
  },
];
