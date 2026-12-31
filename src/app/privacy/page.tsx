import {
  LegalLink,
  LegalPage,
  type LegalSection,
} from "@/components/ui/LegalPage";
import {
  BookOpen,
  Globe,
  Lock,
  Mic,
  RefreshCw,
  UserRoundSearch,
} from "lucide-react";

export const metadata = {
  title: "Privacy Policy — Ihsan",
  description: "How Ihsan handles your information.",
};

const SECTIONS: LegalSection[] = [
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
        through our app. What you enter and what you read is stored locally on
        your device. We ensure that any external libraries we use adhere to this
        same principle. Some Quran features use the internet, and the next two
        sections say exactly what they send.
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
          The Arabic text of the Quran is inside the app. Translations, tafsir,
          word meanings and recitation details come from{" "}
          <LegalLink href="https://quran.foundation">Quran Foundation</LegalLink>
          , the organisation behind Quran.com and QuranReflect, through its APIs.
          We keep a copy of this content on our own server at
          quran.ihsanpath.com. The app contacts that server when you use these
          features, and once a day to keep your downloads correct.
        </p>
        <p>
          You need no account, and we do not ask who you are. Each request
          carries your IP address, as every internet request does, and an
          anonymous key that Apple&rsquo;s App Attest service makes for the app
          on your device. The key only proves that the request comes from the
          real Ihsan app. We use both to protect the server from misuse, we do
          not keep a log of these requests, and we do not link them to you.
        </p>
        <p>
          Our server runs on Cloudflare, which handles your IP address to
          deliver the content. See the{" "}
          <LegalLink href="https://www.cloudflare.com/privacypolicy/">
            Cloudflare privacy policy
          </LegalLink>
          . When you play or download a recitation, the audio comes straight
          from the servers of Quran Foundation and its audio hosts, which also
          see your IP address. See the{" "}
          <LegalLink href="https://quran.com/privacy">
            Quran.com privacy policy
          </LegalLink>
          .
        </p>
        <p>
          What you read, your bookmarks, notes, marks and reading progress say
          something about your faith, so we treat them as sensitive. They stay
          on your device, and in your own iCloud or computer backup if you make
          one. They are never sent to us or to Quran Foundation, and they are
          never sold, used for advertising or used to train AI. You can delete
          all of them by deleting the app.
        </p>
      </div>
    ),
  },
  {
    id: "recite",
    title: "Microphone and Recite",
    icon: Mic,
    body: (
      <p>
        Recite listens while you read aloud and marks your place on the page. It
        starts only when you tap the microphone, and iOS asks for your
        permission first. Your device recognises the speech itself where it can.
        Where it cannot, the app asks you before it sends your voice to
        Apple&rsquo;s speech recognition service, and Recite stays off if you
        refuse. We never receive or keep your voice. See{" "}
        <LegalLink href="https://www.apple.com/legal/privacy/">
          Apple&rsquo;s privacy policy
        </LegalLink>
        . Recordings that you make to compare your reading stay on your device.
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
    <LegalPage
      title="Privacy"
      accent="Policy"
      lastUpdated="December 2026"
      intro="At Ihsan, we value your privacy and are committed to protecting your personal information."
      sections={SECTIONS}
    />
  );
}
