import { Scheherazade_New } from "next/font/google";
import { Timeline } from "@/components/about/Timeline";
import { Principles } from "@/components/about/Principles";
import { PageEnter } from "@/components/ui/PageEnter";
import { SITE } from "@/lib/constants";

// Scheherazade New is a classical Naskh designed specifically for high-fidelity
// Qur'an + hadith typesetting — proper harakat positioning and connections.
const arabicFont = Scheherazade_New({
  subsets: ["arabic"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata = {
  title: `About — ${SITE.name}`,
  description: `Learn the story and intention behind ${SITE.name}.`,
};

export default function AboutPage() {
  return (
    <main className="relative pt-24 sm:pt-28 pb-24 sm:pb-32 min-h-screen">
      <PageEnter className="mx-auto max-w-5xl px-5 sm:px-6">
        {/* Hero */}
        <div className="text-center mb-8 sm:mb-10 max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-7xl font-bold text-white tracking-tight leading-[1.05]">
            About{" "}
            <span className="bg-gold-gradient bg-clip-text text-transparent">
              {SITE.name}
            </span>
          </h1>
        </div>

        {/* Hadith on Ihsan */}
        <figure className="relative mx-auto max-w-2xl mb-10 sm:mb-12">
          <div className="relative rounded-3xl border border-gold-300/20 bg-white/[0.02] backdrop-blur-xl px-5 py-7 sm:px-6 sm:py-8 md:px-10 md:py-10 shadow-glass overflow-hidden">
            {/* Gold hairlines */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-300/60 to-transparent"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold-300/40 to-transparent"
            />
            {/* Soft gold glow */}
            <div
              aria-hidden
              className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-56 w-[28rem] rounded-full"
              style={{
                background:
                  "radial-gradient(ellipse, rgba(220,179,59,0.18), transparent 70%)",
              }}
            />

            {/* Context — Gabriel's question + the Prophet's reply on one line */}
            <p className="relative text-center text-sm md:text-base text-white/70 mb-7">
              {"When Gabriel "}
              <span
                lang="ar"
                className={`${arabicFont.className} align-middle`}
              >
                ﵇
              </span>
              {" asked, "}
              <span className="italic text-white/85">
                &ldquo;Tell me about ihsan&rdquo;
              </span>
              {", the "}
              <span className="font-semibold text-gold-200">
                {"Prophet "}
                <span className="font-sans">ﷺ</span>
              </span>
              {" said:"}
            </p>

            <blockquote className="relative text-center">
              <p
                lang="ar"
                dir="rtl"
                className={`${arabicFont.className} font-bold sm:whitespace-nowrap text-base sm:text-xl md:text-2xl leading-[2.1] py-1 text-gold-200`}
              >
                أَنْ تَعْبُدَ اللَّهَ كَأَنَّكَ تَرَاهُ، فَإِنْ لَمْ تَكُنْ تَرَاهُ فَإِنَّهُ يَرَاكَ
              </p>
              <p className="mt-4 text-white/85 text-base md:text-lg italic leading-relaxed max-w-xl mx-auto">
                &ldquo;To worship Allah as though you see Him, and if you cannot
                see Him, then truly He sees you.&rdquo;
              </p>
            </blockquote>

            <figcaption className="relative mt-9 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 sm:gap-x-3 text-[11px] sm:text-xs px-2">
              <span
                aria-hidden
                className="h-px w-6 sm:w-10 bg-gradient-to-r from-transparent to-gold-300/60"
              />
              <span className="uppercase tracking-[0.16em] sm:tracking-[0.18em] font-semibold text-gold-200">
                Sahih Muslim 8
              </span>
              <span className="text-gold-300/50">·</span>
              <span className="text-white/55 italic">Hadith of Jibrīl</span>
              <span
                aria-hidden
                className="h-px w-6 sm:w-10 bg-gradient-to-l from-transparent to-gold-300/60"
              />
            </figcaption>
          </div>
        </figure>

        <Principles />

        <Timeline />

        {/* Signature line */}
        <div className="mt-28 text-center">
          <div className="inline-flex items-center gap-3 text-white/40 text-sm">
            <span className="h-px w-10 bg-gradient-to-r from-transparent to-gold-300/50" />
            <span className="italic">Walking the path, together.</span>
            <span className="h-px w-10 bg-gradient-to-l from-transparent to-gold-300/50" />
          </div>
        </div>
      </PageEnter>
    </main>
  );
}
