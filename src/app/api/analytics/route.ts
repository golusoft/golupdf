import { NextResponse } from "next/server";
import { getSupabaseServiceClient } from "@/lib/supabase/server";

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => null);
    if (!body) return NextResponse.json({ ok: true });
    const sb = getSupabaseServiceClient();
    if (sb) {
      // Table: analytics_events
      await sb.from("analytics_events").insert({
        kind: body.kind || "event",
        name: body.name || null,
        value: body.value ?? null,
        path: body.path || null,
        meta: body,
      });
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: true });
  }
}
