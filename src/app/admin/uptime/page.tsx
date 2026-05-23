import { Activity } from "lucide-react";

interface Monitor {
  id: number;
  friendly_name: string;
  url: string;
  status: number;
  all_time_uptime_ratio?: string;
  custom_uptime_ratio?: string;
  response_times?: { datetime: number; value: number }[];
}

async function fetchMonitors(): Promise<Monitor[]> {
  const apiKey = process.env.UPTIMEROBOT_API_KEY;
  if (!apiKey) return [];
  try {
    const res = await fetch("https://api.uptimerobot.com/v2/getMonitors", {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded", "cache-control": "no-cache" },
      body: new URLSearchParams({
        api_key: apiKey,
        format: "json",
        custom_uptime_ratios: "1-7-30",
        response_times: "1",
        response_times_limit: "10",
      }).toString(),
      next: { revalidate: 120 },
    });
    const json = await res.json();
    return json?.monitors || [];
  } catch {
    return [];
  }
}

const statusLabel: Record<number, { label: string; color: string }> = {
  0: { label: "Paused", color: "bg-zinc-400" },
  1: { label: "Not checked yet", color: "bg-zinc-400" },
  2: { label: "Up", color: "bg-emerald-500" },
  8: { label: "Seems down", color: "bg-amber-500" },
  9: { label: "Down", color: "bg-rose-500" },
};

export default async function AdminUptimePage() {
  const monitors = await fetchMonitors();
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Uptime</h1>
        <p className="mt-1 text-sm text-muted-foreground">Live monitor data via UptimeRobot.</p>
      </div>

      {monitors.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border bg-secondary/30 p-10 text-center">
          <Activity className="mx-auto h-6 w-6 text-muted-foreground" />
          <p className="mt-2 text-sm font-medium">No monitors yet</p>
          <p className="mt-1 text-xs text-muted-foreground">Set <code className="rounded bg-secondary px-1">UPTIMEROBOT_API_KEY</code> and add monitors at uptimerobot.com.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {monitors.map((m) => {
            const s = statusLabel[m.status] || statusLabel[1];
            const ratios = (m.custom_uptime_ratio || "").split("-");
            return (
              <div key={m.id} className="rounded-2xl border border-border bg-card p-5">
                <div className="flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className={`h-2 w-2 rounded-full ${s.color}`} />
                      <h3 className="truncate text-sm font-semibold">{m.friendly_name}</h3>
                      <span className="text-xs text-muted-foreground">{s.label}</span>
                    </div>
                    <a href={m.url} target="_blank" rel="noopener noreferrer" className="mt-1 block truncate text-xs text-primary">{m.url}</a>
                  </div>
                  <div className="grid grid-cols-3 gap-3 text-right text-xs">
                    <div>
                      <div className="font-bold">{ratios[0] || "—"}%</div>
                      <div className="text-muted-foreground">24h</div>
                    </div>
                    <div>
                      <div className="font-bold">{ratios[1] || "—"}%</div>
                      <div className="text-muted-foreground">7d</div>
                    </div>
                    <div>
                      <div className="font-bold">{ratios[2] || "—"}%</div>
                      <div className="text-muted-foreground">30d</div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
