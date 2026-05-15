import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/admin-auth";
import { addComment } from "@/lib/feature-requests-store";

export const dynamic = "force-dynamic";

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const { id } = await params;
  let payload: unknown;
  try {
    payload = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const body =
    typeof (payload as { body?: unknown })?.body === "string"
      ? (payload as { body: string }).body.trim()
      : "";

  if (!body || body.length < 2 || body.length > 2000) {
    return NextResponse.json(
      { error: "Reply must be 2-2000 characters." },
      { status: 400 }
    );
  }

  const result = await addComment(id, {
    body,
    anonymous: false,
    username: "Ihsan",
    isAdmin: true,
  });
  if (!result) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(result, { status: 201 });
}
