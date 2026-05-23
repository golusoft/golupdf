import { NextResponse } from "next/server";
import { z } from "zod";
import { getSupabaseServiceClient } from "@/lib/supabase/server";

const schema = z.object({
  name: z.string().min(1).max(120),
  email: z.string().email(),
  message: z.string().min(1).max(4000),
});

export async function POST(req: Request) {
  try {
    const data = schema.parse(await req.json());
    const sb = getSupabaseServiceClient();
    if (sb) {
      // Table: contact_submissions
      await sb.from("contact_submissions").insert({
        name: data.name,
        email: data.email,
        message: data.message,
      });
    }
    return NextResponse.json({ ok: true });
  } catch (e: any) {
    return NextResponse.json({ ok: false, error: e?.message }, { status: 400 });
  }
}
