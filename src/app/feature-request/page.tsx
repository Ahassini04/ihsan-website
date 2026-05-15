import { readAll } from "@/lib/feature-requests-store";
import { FeatureRequestApp } from "@/components/feature-request/FeatureRequestApp";
import { PageEnter } from "@/components/ui/PageEnter";

export const metadata = {
  title: "Request a Feature — Ihsan",
  description: "Help shape Ihsan by submitting feature ideas and bug reports.",
};

export const dynamic = "force-dynamic";

export default async function FeatureRequestPage() {
  const initialItems = await readAll();

  return (
    <main className="relative pt-20 pb-24 min-h-screen">
      <PageEnter className="mx-auto max-w-6xl px-6">
        <div className="text-center mb-8 max-w-2xl mx-auto">
          <h1 className="text-4xl md:text-7xl font-bold text-white tracking-tight leading-[1.05]">
            Shape{" "}
            <span className="bg-gold-gradient bg-clip-text text-transparent">
              Ihsan
            </span>
          </h1>
          <p className="mt-5 text-white/65 text-base md:text-lg">
            Share feature ideas, report bugs, and vote on what matters most.
            Switch to the board to see what we&apos;re building next.
          </p>
        </div>

        <FeatureRequestApp initialItems={initialItems} />
      </PageEnter>
    </main>
  );
}
