import { NextResponse } from "next/server";
import { z } from "zod";
import { getSupabaseServiceClient } from "@/lib/supabase/server";

const schema = z.object({ email: z.string().email() });

export async function POST(req: Request) {
  try {
    const json = await req.json();
    const { email } = schema.parse(json);
    const sb = getSupabaseServiceClient();
    if (sb) {
      // Table: subscribers (email TEXT PRIMARY KEY, created_at TIMESTAMPTZ DEFAULT NOW())
      await sb.from("subscribers").upsert({ email }, { onConflict: "email" });
    }
    return NextResponse.json({ ok: true });
  } catch (e: any) {
    return NextResponse.json({ ok: false, error: e?.message || "invalid" }, { status: 400 });
  }
}
