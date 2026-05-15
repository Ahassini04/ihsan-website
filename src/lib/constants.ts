// Centralized site config. Update these values as the project evolves.

export const SITE = {
  name: "Ihsan",
  tagline: "Path to excellence.",
  description:
    "Ihsan is a modern iOS companion for your spiritual journey — designed to help you build consistency, mindfulness, and purpose.", // TEMP
  email: "hello@ihsanapp.com", // TEMP — replace with real contact email
  appStoreUrl: "https://apps.apple.com/us/app/ihsan/id6498401513",
  social: {
    // Add when ready: twitter, instagram, etc.
  },
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/feature-request", label: "Request a Feature" },
] as const;
