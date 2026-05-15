import { Hero } from "@/components/home/Hero";
import { PhoneShowcase } from "@/components/home/PhoneShowcase";
import { DownloadCTA } from "@/components/home/DownloadCTA";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <PhoneShowcase />
      <DownloadCTA />
    </main>
  );
}
