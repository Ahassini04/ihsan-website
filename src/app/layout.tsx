import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingDownloadCTA } from "@/components/layout/FloatingDownloadCTA";
import { AmbientBackground } from "@/components/ui/AmbientBackground";
import { SITE } from "@/lib/constants";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: `${SITE.name} — ${SITE.tagline}`,
  description: SITE.description,
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
  openGraph: {
    title: SITE.name,
    description: SITE.description,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`dark ${jakarta.variable}`} suppressHydrationWarning>
      <body
        className="min-h-screen bg-ink-950 text-white antialiased font-sans"
        suppressHydrationWarning
      >
        <AmbientBackground />
        <Navbar />
        {children}
        <Footer />
        <FloatingDownloadCTA />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
