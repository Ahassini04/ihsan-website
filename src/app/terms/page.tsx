import {
  LegalLink,
  LegalPage,
  type LegalSection,
} from "@/components/ui/LegalPage";
import {
  BookOpen,
  HeartHandshake,
  RefreshCw,
  Scale,
  Smartphone,
} from "lucide-react";

export const metadata = {
  title: "Terms of Use — Ihsan",
  description: "The terms for using the Ihsan app.",
};

const SECTIONS: LegalSection[] = [
  {
    id: "using",
    title: "Using Ihsan",
    icon: Smartphone,
    body: (
      <p>
        Ihsan is free to use for your own worship, reading and study. By using
        the app you agree to these terms. If you do not agree with them, please
        do not use the app. Apple&rsquo;s{" "}
        <LegalLink href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">
          standard licence agreement
        </LegalLink>{" "}
        also applies to the app.
      </p>
    ),
  },
  {
    id: "quran-content",
    title: "Quran Content",
    icon: BookOpen,
    body: (
      <div className="space-y-4">
        <p>
          Quran data provided by{" "}
          <LegalLink href="https://quran.foundation">Quran Foundation</LegalLink>
          . Translations, tafsir, word meanings and recitations belong to their
          authors, reciters and publishers. The app names them where you choose
          them.
        </p>
        <p>
          You may read, listen and share verses for personal use. You may not
          change the text of the Quran, sell this content, copy it in bulk, offer
          it to others as data, or use it to train AI models. You may not present
          it in a way that changes its meaning or promotes hatred.
        </p>
        <p>
          You may not try to get around the protection of our server or use it
          from anything other than the Ihsan app.
        </p>
      </div>
    ),
  },
  {
    id: "care",
    title: "Accuracy",
    icon: HeartHandshake,
    body: (
      <p>
        We take great care with the text of the Quran, prayer times and every
        other part of the app, but mistakes can happen. Recite follows your place
        by voice. It does not judge your recitation and it is not a teacher.
        Translations and tafsir explain the Quran and do not replace a qualified
        scholar. If you find a mistake, please tell us and we will correct it.
      </p>
    ),
  },
  {
    id: "liability",
    title: "No Warranty",
    icon: Scale,
    body: (
      <p>
        The app is provided as it is, without a warranty of any kind. As far as
        the law allows, neither Ihsan nor Quran Foundation is liable for a loss
        that comes from using the app or from being unable to use it. Features
        that need our server can change, pause or end.
      </p>
    ),
  },
  {
    id: "updates",
    title: "Changes to These Terms",
    icon: RefreshCw,
    body: (
      <p>
        We may update these terms as the app grows. Any changes will be posted
        on this page with a new date. Our{" "}
        <LegalLink href="/privacy">Privacy Policy</LegalLink> explains how the
        app handles your information.
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of"
      accent="Use"
      lastUpdated="December 2026"
      intro="These terms explain what you can expect from Ihsan and what we ask of you."
      sections={SECTIONS}
    />
  );
}
