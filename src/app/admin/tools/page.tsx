import Link from "next/link";
import { tools, categoryMeta } from "@/data/tools";

export default function AdminToolsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Tool stats</h1>
        <p className="mt-1 text-sm text-muted-foreground">Per-tool runs, conversions, and engagement.</p>
      </div>

      <div className="rounded-2xl border border-border bg-card">
        <div className="grid grid-cols-12 border-b border-border px-5 py-3 text-xs font-semibold uppercase text-muted-foreground">
          <div className="col-span-5">Tool</div>
          <div className="col-span-2">Category</div>
          <div className="col-span-2 text-right">Runs (30d)</div>
          <div className="col-span-2 text-right">Avg time</div>
          <div className="col-span-1 text-right">CVR</div>
        </div>
        <div className="divide-y divide-border">
          {tools.map((t, i) => (
            <div key={t.slug} className="grid grid-cols-12 items-center px-5 py-3 text-sm">
              <div className="col-span-5 flex items-center gap-3">
                <div className={`grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br ${t.color} text-white`}>
                  <t.icon className="h-4 w-4" />
                </div>
                <Link href={`/tools/${t.slug}`} className="font-medium hover:text-primary">{t.name}</Link>
              </div>
              <div className="col-span-2 text-xs text-muted-foreground">{categoryMeta[t.category].label}</div>
              <div className="col-span-2 text-right font-mono text-xs">{(28000 - i * 700).toLocaleString()}</div>
              <div className="col-span-2 text-right font-mono text-xs">{(0.8 + (i % 4) * 0.3).toFixed(1)}s</div>
              <div className="col-span-1 text-right font-semibold text-emerald-600">{(72 - (i % 9) * 2)}%</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
