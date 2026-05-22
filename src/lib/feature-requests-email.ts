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
  html: string;
  reply_to?: string;
  attachments?: ResendAttachment[];
};

// Read at runtime — SITE_URL (non-NEXT_PUBLIC) avoids Next.js build-time
// inlining, which would otherwise bake `localhost:3000` into the bundle.
function siteUrl(): string {
  const raw = process.env.SITE_URL ?? "https://www.ihsanpath.com";
  return raw.replace(/\/$/, "");
}

function adminLink(id: string): string {
  return `${siteUrl()}/admin?highlight=${id}`;
}

function publicLink(id: string): string {
  return `${siteUrl()}/feature-request?id=${id}`;
}

const LABEL_COLOR: Record<string, string> = {
  feature: "#d4af37",
  bug: "#fb7185",
  improvement: "#34d399",
  ui: "#e879f9",
  content: "#7dd3fc",
  performance: "#fbbf24",
};

function escapeHtml(s: string): string {
  return s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleString("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

function attribution(item: FeatureRequest): string {
  if (item.anonymous) return "Anonymous";
  return item.email ? `${item.username} <${item.email}>` : item.username;
}

type Section =
  | { label: string; value: string }
  | { label: string; value: string; color: string };

type Template = {
  heading: string;
  preheader: string;
  sections: Section[];
  bodyTitle?: string;
  bodyText?: string;
  ctaLabel: string;
  ctaUrl: string;
  secondaryCta?: { label: string; url: string };
  footerNote?: string;
};

function renderHtml(t: Template): string {
  const sectionsHtml = t.sections
    .map((s) => {
      let swatch = "";
      if ("color" in s) {
        swatch = `<span style="display:inline-block;width:8px;height:8px;border-radius:999px;background:${s.color};margin-right:8px;vertical-align:middle;"></span>`;
      }
      return `<tr>
        <td style="padding:5px 16px 5px 0;color:#8a8a8a;font-size:12px;font-weight:500;text-transform:uppercase;letter-spacing:0.06em;white-space:nowrap;vertical-align:top;">${escapeHtml(s.label)}</td>
        <td style="padding:5px 0;color:#f5f5f5;font-size:14px;vertical-align:top;">${swatch}${escapeHtml(s.value)}</td>
      </tr>`;
    })
    .join("");

  const bodyBlock = t.bodyText
    ? `<tr><td style="padding:8px 32px 0 32px;">
        ${
          t.bodyTitle
            ? `<div style="color:#8a8a8a;font-size:12px;font-weight:500;text-transform:uppercase;letter-spacing:0.06em;margin-bottom:10px;">${escapeHtml(t.bodyTitle)}</div>`
            : ""
        }
        <div style="background:#141414;border:1px solid #242424;border-radius:10px;padding:16px 18px;color:#e5e5e5;font-size:14px;line-height:1.6;white-space:pre-wrap;word-break:break-word;">${escapeHtml(t.bodyText)}</div>
      </td></tr>`
    : "";

  const secondaryHtml = t.secondaryCta
    ? `&nbsp;&nbsp;<a href="${t.secondaryCta.url}" style="display:inline-block;padding:10px 18px;border-radius:8px;color:#d4d4d4;font-size:14px;font-weight:500;text-decoration:none;border:1px solid #2f2f2f;">${escapeHtml(t.secondaryCta.label)}</a>`
    : "";

  const footerHtml = t.footerNote
    ? `<tr><td style="padding:0 32px 4px 32px;color:#5f5f5f;font-size:12px;font-style:italic;">${escapeHtml(t.footerNote)}</td></tr>`
    : "";

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <meta name="color-scheme" content="dark" />
    <meta name="supported-color-schemes" content="dark" />
    <title>${escapeHtml(t.heading)}</title>
  </head>
  <body style="margin:0;padding:0;background:#0a0a0a;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;-webkit-font-smoothing:antialiased;">
    <div style="display:none;max-height:0;overflow:hidden;color:transparent;">${escapeHtml(t.preheader)}</div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#0a0a0a;">
      <tr>
        <td align="center" style="padding:32px 16px;">
          <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;background:#0f0f0f;border:1px solid #1f1f1f;border-radius:14px;">
            <tr>
              <td style="padding:20px 32px;border-bottom:1px solid #1a1a1a;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                  <tr>
                    <td align="left" style="font-family:Georgia,'Times New Roman',serif;font-size:18px;color:#d4af37;letter-spacing:0.04em;">Ihsan</td>
                    <td align="right" style="color:#666;font-size:11px;text-transform:uppercase;letter-spacing:0.08em;">Feature requests</td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr>
              <td style="padding:28px 32px 16px 32px;">
                <div style="color:#fafafa;font-size:20px;font-weight:600;line-height:1.35;">${escapeHtml(t.heading)}</div>
              </td>
            </tr>
            <tr>
              <td style="padding:0 32px;">
                <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="width:100%;">
                  ${sectionsHtml}
                </table>
              </td>
            </tr>
            <tr><td style="height:20px;line-height:20px;">&nbsp;</td></tr>
            ${bodyBlock}
            <tr>
              <td align="left" style="padding:24px 32px 8px 32px;">
                <a href="${t.ctaUrl}" style="display:inline-block;padding:11px 22px;border-radius:8px;background:#d4af37;color:#0a0a0a;font-size:14px;font-weight:600;text-decoration:none;">${escapeHtml(t.ctaLabel)}</a>${secondaryHtml}
              </td>
            </tr>
            ${footerHtml}
            <tr><td style="height:12px;line-height:12px;">&nbsp;</td></tr>
          </table>
          <div style="color:#555;font-size:11px;margin-top:14px;letter-spacing:0.04em;">Ihsan &middot; ihsanpath.com</div>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

function renderText(t: Template): string {
  const lines: string[] = [t.heading, ""];
  for (const s of t.sections) {
    lines.push(`${s.label}: ${s.value}`);
  }
  if (t.bodyText) {
    lines.push("", t.bodyTitle ?? "", t.bodyText);
  }
  lines.push("", `${t.ctaLabel}: ${t.ctaUrl}`);
  if (t.secondaryCta) lines.push(`${t.secondaryCta.label}: ${t.secondaryCta.url}`);
  if (t.footerNote) lines.push("", t.footerNote);
  return lines.filter((l) => l !== undefined).join("\n");
}

async function send(
  subject: string,
  template: Template,
  opts: { replyTo?: string; attachment?: EmailAttachment } = {}
): Promise<void> {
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

  const payload: ResendPayload = {
    from,
    to,
    subject,
    text: renderText(template),
    html: renderHtml(template),
  };
  if (opts.replyTo) payload.reply_to = opts.replyTo;
  if (opts.attachment) payload.attachments = [opts.attachment];

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      const body = await res.text();
      console.error("[feature-requests] Resend failed:", res.status, body);
    }
  } catch (err) {
    console.error("[feature-requests] Resend threw:", err);
  }
}

export async function notifySubmission(
  item: FeatureRequest,
  attachment?: EmailAttachment
): Promise<void> {
  const label = getLabel(item.label);
  const subject = `New ${label.name.toLowerCase()}: ${item.title}`;

  const sections: Section[] = [
    { label: "Type", value: label.name, color: LABEL_COLOR[item.label] ?? "#d4af37" },
    { label: "From", value: attribution(item) },
    { label: "Submitted", value: formatDate(item.createdAt) },
  ];
  if (attachment) {
    sections.push({ label: "Attachment", value: attachment.filename });
  }

  await send(
    subject,
    {
      heading: item.title,
      preheader: `New ${label.name.toLowerCase()} from ${item.anonymous ? "anonymous" : item.username}`,
      sections,
      bodyTitle: "Description",
      bodyText: item.body,
      ctaLabel: "Open in admin",
      ctaUrl: adminLink(item.id),
      secondaryCta: { label: "View public", url: publicLink(item.id) },
    },
    {
      replyTo: !item.anonymous && item.email ? item.email : undefined,
      attachment,
    }
  );
}

export async function notifyComment(
  item: FeatureRequest,
  comment: FeatureComment
): Promise<void> {
  if (comment.isAdmin) return; // don't email yourself

  const subject = `Reply on "${item.title}"`;
  const who = comment.anonymous ? "Anonymous" : comment.username;

  await send(subject, {
    heading: `New reply on "${item.title}"`,
    preheader: `${who} replied`,
    sections: [
      { label: "From", value: who },
      { label: "Posted", value: formatDate(comment.createdAt) },
    ],
    bodyTitle: "Reply",
    bodyText: comment.body,
    ctaLabel: "Open in admin",
    ctaUrl: adminLink(item.id),
    secondaryCta: { label: "View thread", url: publicLink(item.id) },
  });
}

export async function notifyVote(item: FeatureRequest): Promise<void> {
  const status = STATUS_META[item.status];
  const label = getLabel(item.label);
  const subject = `+1 upvote: ${item.title}`;

  await send(subject, {
    heading: `New upvote on "${item.title}"`,
    preheader: `${item.votes} total vote${item.votes === 1 ? "" : "s"}`,
    sections: [
      { label: "Type", value: label.name, color: LABEL_COLOR[item.label] ?? "#d4af37" },
      { label: "Status", value: status.name },
      { label: "Total votes", value: String(item.votes) },
    ],
    ctaLabel: "Open in admin",
    ctaUrl: adminLink(item.id),
    secondaryCta: { label: "View public", url: publicLink(item.id) },
    footerNote: "Vote alerts fire for upvotes only.",
  });
}
