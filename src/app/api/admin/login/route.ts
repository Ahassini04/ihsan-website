import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import {
  ADMIN_COOKIE,
  cookieOptions,
  passwordMatches,
  signSession,
} from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  let payload: unknown;
  try {
    payload = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const password =
    typeof (payload as { password?: unknown })?.password === "string"
      ? (payload as { password: string }).password
      : "";

  if (!passwordMatches(password)) {
    // Tiny delay to slow brute-force a touch.
    await new Promise((r) => globalThis.setTimeout(r, 400));
    return NextResponse.json({ error: "Incorrect password." }, { status: 401 });
  }

  const jar = await cookies();
  jar.set(ADMIN_COOKIE, signSession(), cookieOptions());
  return NextResponse.json({ ok: true });
}
