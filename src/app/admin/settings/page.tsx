import { Settings } from "lucide-react";

export default function AdminSettingsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="mt-1 text-sm text-muted-foreground">Configuration and integrations.</p>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <ConfigCard
          title="Google Analytics 4"
          var_name="NEXT_PUBLIC_GA_MEASUREMENT_ID"
          value={process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID}
          help="Set to your G-XXXXXXX measurement ID."
        />
        <ConfigCard
          title="Search Console"
          var_name="GOOGLE_SEARCH_CONSOLE_VERIFICATION"
          value={process.env.GOOGLE_SEARCH_CONSOLE_VERIFICATION}
          help="HTML meta verification token."
        />
        <ConfigCard
          title="UptimeRobot"
          var_name="UPTIMEROBOT_API_KEY"
          value={process.env.UPTIMEROBOT_API_KEY ? "•••••••• (configured)" : ""}
          help="Read-only API key from uptimerobot.com."
        />
        <ConfigCard
          title="Supabase URL"
          var_name="NEXT_PUBLIC_SUPABASE_URL"
          value={process.env.NEXT_PUBLIC_SUPABASE_URL}
          help="Your Supabase project URL."
        />
        <ConfigCard
          title="Supabase service role key"
          var_name="SUPABASE_SERVICE_ROLE_KEY"
          value={process.env.SUPABASE_SERVICE_ROLE_KEY ? "•••••••• (configured)" : ""}
          help="Server-only — used to write analytics & feedback."
        />
        <ConfigCard
          title="Conversion API"
          var_name="CONVERT_API_URL"
          value={process.env.CONVERT_API_URL}
          help="External LibreOffice/Pandoc/Aspose endpoint for PDF↔Office conversions."
        />
      </div>
    </div>
  );
}

function ConfigCard({ title, var_name, value, help }: { title: string; var_name: string; value?: string; help: string }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <div className="flex items-center gap-2 text-xs font-semibold uppercase text-muted-foreground">
        <Settings className="h-3.5 w-3.5" /> {title}
      </div>
      <div className="mt-3 text-sm font-semibold">{title}</div>
      <code className="mt-2 block rounded-lg bg-secondary px-3 py-2 text-xs">{var_name}</code>
      <div className="mt-2 text-sm">
        {value ? <span className="font-medium text-emerald-600">{value}</span> : <span className="text-rose-500">Not configured</span>}
      </div>
      <p className="mt-2 text-xs text-muted-foreground">{help}</p>
    </div>
  );
}
