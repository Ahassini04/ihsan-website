import type { FeatureComment, FeatureRequest } from "./feature-requests";
import { getLabel, STATUS_META } from "./feature-requests";

export type EmailAttachment = {
  filename: string;
  content: string; // base64
};

type ResendAttachment = {
  filename: string;
  content: string; // base64
};

type ResendPayload = {
  from: string;
  to: string;
  subject: string;
  text: string;
  attachments?: ResendAttachment[];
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

async function send(payload: Omit<ResendPayload, "from" | "to">): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.FEATURE_REQUEST_NOTIFY_TO ?? "ihsanreach@gmail.com";
  const from =
    process.env.FEATURE_REQUEST_NOTIFY_FROM ?? "Ihsan <onboarding@resend.dev>";

  if (!apiKey) {
    console.warn(
      "[feature-requests] Skipping email — set RESEND_API_KEY to enable."
    );
    return;
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({ from, to, ...payload } satisfies ResendPayload),
    });
    if (!res.ok) {
      const body = await res.text();
      console.error("[feature-requests] Resend failed:", res.status, body);
    }
  } catch (err) {
    console.error("[feature-requests] Resend threw:", err);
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
    attachments: attachment ? [attachment] : undefined,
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
