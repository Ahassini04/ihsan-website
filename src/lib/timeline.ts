import type { LucideIcon } from "lucide-react";
import {
  Bell,
  ChartPie,
  Compass,
  HeartHandshake,
  Palette,
  Rocket,
  Sparkles,
} from "lucide-react";

export type TimelineEntry = {
  id: string;
  date: string;
  title: string;
  body: string;
  icon: LucideIcon;
  image?: string;
};

// Milestones drawn from the app's commit history and App Store release dates.
export const TIMELINE: TimelineEntry[] = [
  {
    id: "spark",
    date: "May 2023",
    title: "The first commit",
    body: "Ihsan starts as a small SwiftUI project. By June it has a prayer-times back end, the gradient sky that follows the day, and the hexagon prayer grid that still anchors the home screen.",
    icon: Sparkles,
  },
  {
    id: "foundations",
    date: "Summer 2023",
    title: "Qibla, adhan, and the essentials",
    body: "The Qibla compass lands, followed by the Hijri calendar, full adhan notifications, manual location search, and settings for calculation method and high-latitude rules.",
    icon: Compass,
  },
  {
    id: "duas",
    date: "Fall 2023",
    title: "Dua & Adhkar and the 99 Names",
    body: "A library of duas and adhkar with recited audio arrives, along with the 99 Names of Allah and gentle reminder notifications.",
    icon: HeartHandshake,
  },
  {
    id: "tracker",
    date: "Winter 2024",
    title: "Prayer Tracker and widgets",
    body: "Log each prayer and watch your consistency in charts. Home Screen widgets bring the next prayer to a glance, and the spring is spent on a tutorial, info views, and Qibla haptics.",
    icon: ChartPie,
  },
  {
    id: "launch",
    date: "August 2024",
    title: "Live on the App Store",
    body: "Ihsan 1.0 is released on August 24, 2024. Free, private, and without ads.",
    icon: Rocket,
  },
  {
    id: "quran-reminder",
    date: "Dec 2024",
    title: "Version 1.1",
    body: "A daily reminder to recite the Quran, iOS 18 widget fixes, and a Control Center control that opens the Qibla compass.",
    icon: Bell,
  },
  {
    id: "redesign",
    date: "2026",
    title: "Liquid Glass redesign",
    body: "The app is localized, then rebuilt with frosted Liquid Glass surfaces, a floating tab bar, revamped Dua & Adhkar, 99 Names, and Calendar screens, search for the 99 Names, and a new Light & Dark theme alongside the original Sky.",
    icon: Palette,
  },
];
