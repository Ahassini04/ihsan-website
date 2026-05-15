import type { LucideIcon } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { PageEnter } from "@/components/ui/PageEnter";
import {
  Globe,
  Lock,
  Mail,
  RefreshCw,
  UserRoundSearch,
} from "lucide-react";

export const metadata = {
  title: "Privacy Policy — Ihsan",
  description: "How Ihsan handles your information.",
};

const CONTACT_EMAIL = "ihsanreach@gmail.com";
const LAST_UPDATED = "May 2026";

type Section = {
  id: string;
  title: string;
  icon: LucideIcon;
  body: React.ReactNode;
};

const SECTIONS: Section[] = [
  {
    id: "priority",
    title: "Your Privacy is Our Priority",
    icon: Lock,
    body: (
      <p>
        We respect your privacy and{" "}
        <strong className="font-semibold text-white">
          do not collect any personal data
        </strong>{" "}
        through our app. Everything is stored locally on your device. We ensure
        that any external libraries we use adhere to this same principle, so
        your information remains secure and private on your device. Rest
        assured, your data will never be shared with anyone.
      </p>
    ),
  },
  {
    id: "website",
    title: "Website",
    icon: Globe,
    body: (
      <p>
        If you report a bug, your email address and any media files you upload
        will be stored indefinitely so that we can resolve the issue and reach
        out for further details if needed. Feature requests will also remain on
        the website indefinitely, allowing you to edit or remove your comments
        at any time.
      </p>
    ),
  },
  {
    id: "request",
    title: "Making a Request",
    icon: UserRoundSearch,
    body: (
      <p>
        If you would like to inquire about any data you have provided to us —
        including comments or images — please contact us using the email
        provided below.
      </p>
    ),
  },
  {
    id: "updates",
    title: "Policy Updates",
    icon: RefreshCw,
    body: (
      <p>
        We may update this privacy policy in the future as new features are
        added to our app and website. Any changes will be posted on this page.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <main className="relative pt-24 sm:pt-32 md:pt-36 pb-20 sm:pb-24 min-h-screen">
      <PageEnter className="mx-auto max-w-3xl px-5 sm:px-6">
        <div className="text-center mb-10 sm:mb-12">
          <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight leading-[1.05]">
            Privacy{" "}
            <span className="bg-gold-gradient bg-clip-text text-transparent">
              Policy
            </span>
          </h1>
          <p className="mt-4 text-xs sm:text-sm uppercase tracking-[0.18em] text-white/45">
            Last updated · {LAST_UPDATED}
          </p>
        </div>

        <GlassCard className="p-6 sm:p-8 md:p-10">
          <div className="text-white/75 text-[15px] leading-relaxed">
            <p className="text-white/85">
              At Ihsan, we value your privacy and are committed to protecting
              your personal information.
            </p>

            <div className="my-8 h-px bg-gradient-to-r from-transparent via-gold-300/30 to-transparent" />

            <div className="space-y-10">
              {SECTIONS.map((section) => {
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
                  If you have any questions or concerns about this Privacy
                  Policy, please get in touch with us at{" "}
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="text-gold-100 underline decoration-gold-300/40 underline-offset-4 hover:decoration-gold-200 transition"
                  >
                    {CONTACT_EMAIL}
                  </a>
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
