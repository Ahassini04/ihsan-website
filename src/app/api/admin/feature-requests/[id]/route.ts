import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/admin-auth";
import { deleteRequest, updateStatus } from "@/lib/feature-requests-store";
import type { FeatureStatus } from "@/lib/feature-requests";

export const dynamic = "force-dynamic";

const VALID_STATUSES: ReadonlySet<FeatureStatus> = new Set([
  "considering",
  "in-progress",
  "completed",
  "declined",
]);

async function gate() {
  return (await isAdmin())
    ? null
    : NextResponse.json({ error: "Not found" }, { status: 404 });
}

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const blocked = await gate();
  if (blocked) return blocked;

  const { id } = await params;
  let payload: unknown;
  try {
    payload = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const status = (payload as { status?: unknown })?.status as FeatureStatus;
  if (!VALID_STATUSES.has(status)) {
    return NextResponse.json({ error: "Invalid status." }, { status: 400 });
  }
  const item = await updateStatus(id, status);
  if (!item) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ item });
}

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const blocked = await gate();
  if (blocked) return blocked;

  const { id } = await params;
  const removed = await deleteRequest(id);
  if (!removed) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ ok: true });
}
