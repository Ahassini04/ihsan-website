import { after, NextResponse } from "next/server";
import { addComment } from "@/lib/feature-requests-store";
import { notifyComment } from "@/lib/feature-requests-email";

export const dynamic = "force-dynamic";

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  let payload: unknown;
  try {
    payload = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const data = payload as Record<string, unknown>;
  const body = typeof data.body === "string" ? data.body.trim() : "";
  const anonymous = Boolean(data.anonymous);
  const usernameRaw = typeof data.username === "string" ? data.username.trim() : "";
  const parentId =
    typeof data.parentId === "string" && data.parentId.length > 0
      ? data.parentId
      : undefined;

  if (!body || body.length < 2 || body.length > 1000) {
    return NextResponse.json(
      { error: "Comment must be 2-1000 characters." },
      { status: 400 }
    );
  }
  if (!anonymous && !usernameRaw) {
    return NextResponse.json(
      { error: "Share a name or post anonymously." },
      { status: 400 }
    );
  }

  const result = await addComment(id, {
    body,
    anonymous,
    username: anonymous ? "Anonymous" : usernameRaw,
    parentId,
  });

  if (!result) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  after(() => notifyComment(result.item, result.comment).catch(() => {}));

  return NextResponse.json(result, { status: 201 });
}
