import { after, NextResponse } from "next/server";
import { create, readAll } from "@/lib/feature-requests-store";
import {
  notifySubmission,
  type EmailAttachment,
} from "@/lib/feature-requests-email";
import { LABELS, type FeatureLabel } from "@/lib/feature-requests";

export const dynamic = "force-dynamic";

const VALID_LABELS = new Set<FeatureLabel>(LABELS.map((l) => l.value));
const MAX_IMAGE_BYTES = 10 * 1024 * 1024;
const ALLOWED_IMAGE_TYPES = new Set([
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/gif",
]);

type ParsedInput = {
  title: string;
  body: string;
  label: FeatureLabel | string;
  anonymous: boolean;
  username: string;
  email: string;
  image?: File;
};

function asString(value: FormDataEntryValue | null): string {
  return typeof value === "string" ? value : "";
}

async function parse(req: Request): Promise<ParsedInput | null> {
  const contentType = req.headers.get("content-type") ?? "";
  if (contentType.includes("multipart/form-data")) {
    const form = await req.formData();
    const file = form.get("image");
    return {
      title: asString(form.get("title")),
      body: asString(form.get("body")),
      label: asString(form.get("label")),
      anonymous: asString(form.get("anonymous")) === "true",
      username: asString(form.get("username")),
      email: asString(form.get("email")),
      image: file instanceof File && file.size > 0 ? file : undefined,
    };
  }
  if (contentType.includes("application/json")) {
    const data = (await req.json()) as Record<string, unknown>;
    return {
      title: typeof data.title === "string" ? data.title : "",
      body: typeof data.body === "string" ? data.body : "",
      label: typeof data.label === "string" ? data.label : "",
      anonymous: Boolean(data.anonymous),
      username: typeof data.username === "string" ? data.username : "",
      email: typeof data.email === "string" ? data.email : "",
    };
  }
  return null;
}

export async function GET() {
  const items = await readAll();
  return NextResponse.json({ items });
}

type Validated = {
  title: string;
  body: string;
  label: FeatureLabel;
  anonymous: boolean;
  username: string;
  email: string;
};

function validate(input: ParsedInput): { ok: Validated } | { err: string; status: number } {
  const title = input.title.trim();
  const body = input.body.trim();
  const label = input.label as FeatureLabel;
  const username = input.username.trim();
  const email = input.email.trim();
  const anonymous = input.anonymous;

  if (!title || title.length < 4 || title.length > 120) {
    return { err: "Title must be between 4 and 120 characters.", status: 400 };
  }
  if (!body || body.length < 10 || body.length > 2000) {
    return { err: "Description must be between 10 and 2000 characters.", status: 400 };
  }
  if (!VALID_LABELS.has(label)) {
    return { err: "Pick a valid label.", status: 400 };
  }
  if (!anonymous && !username) {
    return { err: "Please share a name or submit anonymously.", status: 400 };
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { err: "That email doesn't look right.", status: 400 };
  }
  return { ok: { title, body, label, anonymous, username, email } };
}

async function buildAttachment(
  file: File
): Promise<{ ok: EmailAttachment } | { err: string; status: number }> {
  if (!ALLOWED_IMAGE_TYPES.has(file.type)) {
    return { err: "Only PNG, JPG, WebP, or GIF screenshots are allowed.", status: 415 };
  }
  if (file.size > MAX_IMAGE_BYTES) {
    return { err: "Screenshot must be 10 MB or smaller.", status: 413 };
  }
  const buf = Buffer.from(await file.arrayBuffer());
  return {
    ok: { filename: file.name || "screenshot", content: buf.toString("base64") },
  };
}

export async function POST(req: Request) {
  let input: ParsedInput | null;
  try {
    input = await parse(req);
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }
  if (!input) {
    return NextResponse.json({ error: "Unsupported content type." }, { status: 415 });
  }

  const result = validate(input);
  if ("err" in result) {
    return NextResponse.json({ error: result.err }, { status: result.status });
  }
  const v = result.ok;

  let attachment: EmailAttachment | undefined;
  if (input.image) {
    const att = await buildAttachment(input.image);
    if ("err" in att) {
      return NextResponse.json({ error: att.err }, { status: att.status });
    }
    attachment = att.ok;
  }

  const item = await create({
    title: v.title,
    body: v.body,
    label: v.label,
    anonymous: v.anonymous,
    username: v.anonymous ? "Anonymous" : v.username,
    email: v.email && !v.anonymous ? v.email : undefined,
  });

  after(() => notifySubmission(item, attachment).catch(() => {}));

  return NextResponse.json({ item }, { status: 201 });
}
