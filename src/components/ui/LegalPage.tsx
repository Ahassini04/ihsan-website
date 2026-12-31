import type { LucideIcon } from "lucide-react";
import { Mail } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { PageEnter } from "@/components/ui/PageEnter";
import { SITE } from "@/lib/constants";

export type LegalSection = {
  id: string;
  title: string;
  icon: LucideIcon;
  body: React.ReactNode;
};

const linkClass =
  "text-gold-100 underline decoration-gold-300/40 underline-offset-4 hover:decoration-gold-200 transition";

export function LegalLink({
  href,
  children,
}: Readonly<{ href: string; children: React.ReactNode }>) {
  return (
    <a href={href} className={linkClass}>
      {children}
    </a>
  );
}

/** The shared layout of the privacy policy and the terms of use. */
export function LegalPage({
  title,
  accent,
  lastUpdated,
  intro,
  sections,
}: Readonly<{
  title: string;
  accent: string;
  lastUpdated: string;
  intro: string;
  sections: LegalSection[];
}>) {
  return (
    <main className="relative pt-24 sm:pt-32 md:pt-36 pb-20 sm:pb-24 min-h-screen">
      <PageEnter className="mx-auto max-w-3xl px-5 sm:px-6">
        <div className="text-center mb-10 sm:mb-12">
          <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight leading-[1.05]">
            {title}{" "}
            <span className="bg-gold-gradient bg-clip-text text-transparent">
              {accent}
            </span>
          </h1>
          <p className="mt-4 text-xs sm:text-sm uppercase tracking-[0.18em] text-white/45">
            Last updated · {lastUpdated}
          </p>
        </div>

        <GlassCard className="p-6 sm:p-8 md:p-10">
          <div className="text-white/75 text-[15px] leading-relaxed">
            <p className="text-white/85">
              {intro}
            </p>

            <div className="my-8 h-px bg-gradient-to-r from-transparent via-gold-300/30 to-transparent" />

            <div className="space-y-10">
              {sections.map((section) => {
                const Icon = section.icon;
                return (
                  <section key={section.id} className="group">
                    <header className="flex items-center gap-3 mb-3">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-gold-300/25 bg-gold-300/[0.06] text-gold-200">
                        <Icon className="h-4 w-4" strokeWidth={2} />
                      </span>
                      <h2 className="text-lg font-semibold text-white tracking-tight">
                        {section.title}
                      </h2>
                    </header>
                    <div className="pl-12 text-white/70 leading-relaxed">
                      {section.body}
                    </div>
                  </section>
                );
              })}
            </div>

            <div className="my-10 h-px bg-gradient-to-r from-transparent via-gold-300/30 to-transparent" />

            <section>
              <header className="flex items-center gap-3 mb-3">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gold-gradient text-ink-950 shadow-gold-glow">
                  <Mail className="h-4 w-4" strokeWidth={2.2} />
                </span>
                <h2 className="text-lg font-semibold text-white tracking-tight">
                  Contact Us
                </h2>
              </header>
              <div className="pl-12 text-white/70 leading-relaxed">
                <p>
                  If you have any questions or concerns about this page, please
                  get in touch with us at{" "}
                  <LegalLink href={`mailto:${SITE.email}`}>{SITE.email}</LegalLink>
                  .
                </p>
              </div>
            </section>
          </div>
        </GlassCard>
      </PageEnter>
    </main>
  );
}
