import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";

export const dynamic = "force-dynamic";

// Touched by an external cron once a week to keep the Supabase free-tier
// project from auto-pausing. Cheap read — one row, no joins.
export async function GET() {
  try {
    const { error } = await supabaseAdmin()
      .from("feature_requests")
      .select("id", { head: true, count: "exact" })
      .limit(1);
    if (error) throw error;
    return NextResponse.json({ ok: true, ts: new Date().toISOString() });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "unknown" },
      { status: 500 }
    );
  }
}
