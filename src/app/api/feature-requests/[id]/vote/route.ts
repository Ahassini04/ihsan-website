import { after, NextResponse } from "next/server";
import { incrementVote } from "@/lib/feature-requests-store";
import { notifyVote } from "@/lib/feature-requests-email";

export const dynamic = "force-dynamic";

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  let payload: unknown = {};
  try {
    payload = await req.json();
  } catch {
    // empty body is fine — default to +1
  }
  const direction = (payload as { direction?: string })?.direction;
  const delta = direction === "down" ? -1 : 1;

  const item = await incrementVote(id, delta);
  if (!item) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  if (delta === 1) {
    after(() => notifyVote(item).catch(() => {}));
  }

  return NextResponse.json({ item });
}
