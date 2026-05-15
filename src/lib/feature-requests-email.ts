import nodemailer, { type Transporter } from "nodemailer";
import type { FeatureComment, FeatureRequest } from "./feature-requests";
import { getLabel, STATUS_META } from "./feature-requests";

export type EmailAttachment = {
  filename: string;
  content: string; // base64
};

type SendPayload = {
  subject: string;
  text: string;
  attachments?: { filename: string; content: string; encoding: "base64" }[];
};

function siteUrl(): string {
  return (
    process.env.NEXT_PUBLIC_SITE_URL ??
    process.env.SITE_URL ??
    "http://localhost:3000"
  );
}

function adminLink(id: string): string {
  return `${siteUrl().replace(/\/$/, "")}/admin?highlight=${id}`;
}

let cachedTransport: Transporter | null = null;

function transport(): Transporter | null {
  if (cachedTransport) return cachedTransport;
  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;
  if (!user || !pass) return null;
  cachedTransport = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: { user, pass },
  });
  return cachedTransport;
}

async function send(payload: SendPayload): Promise<void> {
  const t = transport();
  const to = process.env.FEATURE_REQUEST_NOTIFY_TO ?? "ihsanreach@gmail.com";

  if (!t) {
    console.warn(
      "[feature-requests] Skipping email — set GMAIL_USER and GMAIL_APP_PASSWORD to enable."
    );
    return;
  }

  const fromName = process.env.FEATURE_REQUEST_NOTIFY_FROM_NAME ?? "Ihsan";
  const fromAddress = process.env.GMAIL_USER ?? "";

  try {
    await t.sendMail({
      from: `${fromName} <${fromAddress}>`,
      to,
      subject: payload.subject,
      text: payload.text,
      attachments: payload.attachments?.map((a) => ({
        filename: a.filename,
        content: a.content,
        encoding: a.encoding,
      })),
    });
  } catch (err) {
    console.error("[feature-requests] Gmail SMTP send failed:", err);
  }
}

function attribution(item: FeatureRequest): string {
  if (item.anonymous) return "Anonymous";
  const emailSuffix = item.email ? ` <${item.email}>` : "";
  return `${item.username}${emailSuffix}`;
}

export async function notifySubmission(
  item: FeatureRequest,
  attachment?: EmailAttachment
): Promise<void> {
  const label = getLabel(item.label).name;
  const subject = `[Ihsan • ${label}] ${item.title}`;
  const lines = [
    `New ${label.toLowerCase()} submission`,
    "",
    `From: ${attribution(item)}`,
    `Label: ${label}`,
    `Submitted: ${new Date(item.createdAt).toLocaleString()}`,
  ];
  if (attachment) {
    lines.push(`Screenshot attached: ${attachment.filename}`);
  }
  lines.push("", item.body, "", `Open in admin: ${adminLink(item.id)}`);

  await send({
    subject,
    text: lines.join("\n"),
    attachments: attachment
      ? [{ ...attachment, encoding: "base64" }]
      : undefined,
  });
}

export async function notifyComment(
  item: FeatureRequest,
  comment: FeatureComment
): Promise<void> {
  if (comment.isAdmin) return; // don't email yourself

  const subject = `[Ihsan • Reply] ${item.title}`;
  const who = comment.anonymous ? "Anonymous" : comment.username;
  const lines = [
    `New reply on "${item.title}"`,
    "",
    `From: ${who}`,
    `Posted: ${new Date(comment.createdAt).toLocaleString()}`,
    "",
    comment.body,
    "",
    `Open in admin: ${adminLink(item.id)}`,
  ];
  await send({ subject, text: lines.join("\n") });
}

export async function notifyVote(item: FeatureRequest): Promise<void> {
  const status = STATUS_META[item.status].name;
  const subject = `[Ihsan • Upvote] ${item.title}`;
  const lines = [
    `Someone upvoted "${item.title}"`,
    "",
    `Status: ${status}`,
    `Total votes: ${item.votes}`,
    "",
    `Open in admin: ${adminLink(item.id)}`,
  ];
  await send({ subject, text: lines.join("\n") });
}
