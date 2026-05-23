import { getSupabaseServiceClient } from "@/lib/supabase/server";
import { MessageSquare } from "lucide-react";

export const dynamic = "force-dynamic";

interface Submission {
  id: number;
  name: string;
  email: string;
  message: string;
  created_at: string;
}

export default async function AdminFeedbackPage() {
  const sb = getSupabaseServiceClient();
  let rows: Submission[] = [];
  if (sb) {
    const { data } = await sb
      .from("contact_submissions")
      .select("id, name, email, message, created_at")
      .order("created_at", { ascending: false })
      .limit(100);
    rows = (data as Submission[]) || [];
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Feedback</h1>
        <p className="mt-1 text-sm text-muted-foreground">Contact submissions stored in Supabase.</p>
      </div>

      {rows.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border bg-secondary/30 p-10 text-center">
          <MessageSquare className="mx-auto h-6 w-6 text-muted-foreground" />
          <p className="mt-2 text-sm font-medium">No submissions yet</p>
          <p className="mt-1 text-xs text-muted-foreground">Configure Supabase env vars and create the <code className="rounded bg-secondary px-1">contact_submissions</code> table.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {rows.map((r) => (
            <div key={r.id} className="rounded-2xl border border-border bg-card p-5">
              <div className="flex items-center justify-between">
                <div className="text-sm font-semibold">{r.name}</div>
                <div className="text-xs text-muted-foreground">{new Date(r.created_at).toLocaleString()}</div>
              </div>
              <a href={`mailto:${r.email}`} className="text-xs text-primary">{r.email}</a>
              <p className="mt-2 whitespace-pre-wrap text-sm">{r.message}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
