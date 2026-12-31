import Image from "next/image";
import Link from "next/link";
import { Mail, MessageSquarePlus, Shield, ArrowUpRight, Compass, ScrollText } from "lucide-react";
import { SITE } from "@/lib/constants";
import { AppleLogo } from "@/components/ui/AppleLogo";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-32">
      {/* Top gradient hairline */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-300/50 to-transparent"
      />
      {/* Soft top glow */}
      <div
        aria-hidden
        className="absolute inset-x-0 -top-20 h-40 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 100% at 50% 100%, rgba(220,179,59,0.10), transparent 70%)",
        }}
      />

      <div className="relative bg-ink-950/60 backdrop-blur-xl border-t border-white/[0.06]">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 pt-12 sm:pt-16 pb-24 sm:pb-10">
          {/* Columns */}
          <div className="grid gap-8 sm:gap-10 md:gap-12 grid-cols-2 md:grid-cols-12">
            <div className="col-span-2 md:col-span-5">
              <Link href="/" className="inline-flex items-center gap-3 mb-4 sm:mb-5 group">
                <Image
                  src="/logo.png"
                  alt={`${SITE.name} app icon`}
                  width={44}
                  height={44}
                  className="rounded-2xl transition-transform duration-300 group-hover:scale-105"
                />
                <span className="text-white font-bold text-xl tracking-tight">
                  {SITE.name}
                </span>
              </Link>
              <p className="text-white/55 text-sm leading-relaxed max-w-sm">
                {SITE.description}
              </p>
            </div>

            <FooterColumn title="Connect" className="md:col-span-3">
              <FooterLink href={`mailto:${SITE.email}`} icon={<Mail className="h-4 w-4" />}>
                {SITE.email}
              </FooterLink>
              <FooterLink
                href="/feature-request"
                icon={<MessageSquarePlus className="h-4 w-4" />}
              >
                Request a feature
              </FooterLink>
            </FooterColumn>

            <FooterColumn title="Discover" className="md:col-span-2">
              <FooterLink href="/about" icon={<Compass className="h-4 w-4" />}>
                Learn our journey
              </FooterLink>
              <FooterLink href="/privacy" icon={<Shield className="h-4 w-4" />}>
                Privacy Policy
              </FooterLink>
              <FooterLink href="/terms" icon={<ScrollText className="h-4 w-4" />}>
                Terms of Use
              </FooterLink>
            </FooterColumn>

            <FooterColumn title="App" className="md:col-span-2">
              <FooterLink
                href={SITE.appStoreUrl}
                external
                icon={<AppleLogo className="h-4 w-4" />}
              >
                App Store
              </FooterLink>
            </FooterColumn>
          </div>

          {/* Divider */}
          <div className="mt-10 sm:mt-14 pt-5 sm:pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-3">
            <p className="text-white/40 text-xs">
              © {year} {SITE.name}. All rights reserved.
            </p>
            <div className="flex items-center gap-2">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-gold-300 shadow-[0_0_8px_2px_rgba(220,179,59,0.6)]" />
              <p className="text-white/40 text-xs italic">Crafted with intention.</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  children,
  className,
}: Readonly<{
  title: string;
  children: React.ReactNode;
  className?: string;
}>) {
  return (
    <div className={className}>
      <h4 className="text-gold-200 text-[11px] uppercase tracking-[0.18em] font-semibold mb-4">
        {title}
      </h4>
      <ul className="space-y-3">{children}</ul>
    </div>
  );
}

function FooterLink({
  href,
  children,
  icon,
  external,
}: Readonly<{
  href: string;
  children: React.ReactNode;
  icon: React.ReactNode;
  external?: boolean;
}>) {
  const isInternal = href.startsWith("/");
  const Tag: React.ElementType = isInternal && !external ? Link : "a";
  const externalProps = !isInternal || external ? { target: "_blank", rel: "noopener noreferrer" } : {};

  return (
    <li>
      <Tag
        href={href}
        {...externalProps}
        className="group inline-flex items-center gap-2 text-sm text-white/65 hover:text-gold-100 transition-colors"
      >
        <span className="text-gold-300/80 group-hover:text-gold-200 transition-colors">
          {icon}
        </span>
        <span>{children}</span>
        {!isInternal || external ? (
          <ArrowUpRight className="h-3.5 w-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
        ) : null}
      </Tag>
    </li>
  );
}
