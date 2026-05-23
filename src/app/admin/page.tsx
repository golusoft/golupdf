import Link from "next/link";
import { Activity, BarChart3, FileText, Users, Zap, Eye, MousePointerClick, ShieldCheck } from "lucide-react";
import { StatCard } from "@/components/admin/stat-card";
import { TrafficChart } from "@/components/admin/traffic-chart";
import { tools } from "@/data/tools";
import { posts } from "@/data/blog";

export default function AdminOverview() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Welcome back, admin</h1>
        <p className="mt-1 text-sm text-muted-foreground">Snapshot of GoluPDF performance and growth.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Visitors (30d)" value="184,532" delta="+18.4%" icon={Users} positive />
        <StatCard label="Tool runs (30d)" value="92,481" delta="+22.1%" icon={Zap} positive />
        <StatCard label="Page views (30d)" value="421,219" delta="+12.7%" icon={Eye} positive />
        <StatCard label="Avg LCP" value="1.4s" delta="-0.2s" icon={Activity} positive />
      </div>

      <TrafficChart />

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-border bg-card p-5">
          <h3 className="mb-4 text-sm font-semibold">Top tools</h3>
          <ul className="space-y-3">
            {tools.slice(0, 6).map((t, i) => (
              <li key={t.slug} className="flex items-center gap-3">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-secondary text-xs font-bold">#{i + 1}</span>
                <div className="flex-1">
                  <Link href={`/tools/${t.slug}`} className="text-sm font-medium hover:text-primary">{t.name}</Link>
                  <div className="text-xs text-muted-foreground">{(28000 - i * 2400).toLocaleString()} runs</div>
                </div>
                <div className={`grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br ${t.color} text-white`}>
                  <t.icon className="h-4 w-4" />
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-border bg-card p-5">
          <h3 className="mb-4 text-sm font-semibold">Top blog posts</h3>
          <ul className="space-y-3">
            {posts.slice(0, 6).map((p, i) => (
              <li key={p.slug} className="flex items-center gap-3">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-secondary text-xs font-bold">#{i + 1}</span>
                <div className="flex-1">
                  <Link href={`/blog/${p.slug}`} className="text-sm font-medium hover:text-primary line-clamp-1">{p.title}</Link>
                  <div className="text-xs text-muted-foreground">{(12000 - i * 1100).toLocaleString()} views</div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-border bg-card p-5">
          <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Status</div>
          <div className="mt-2 flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-emerald-500" /><span className="text-sm font-semibold">All systems operational</span></div>
        </div>
        <div className="rounded-2xl border border-border bg-card p-5">
          <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">CWV grade</div>
          <div className="mt-2 inline-flex items-center gap-2 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
            <ShieldCheck className="h-3 w-3" /> Pass
          </div>
        </div>
        <div className="rounded-2xl border border-border bg-card p-5">
          <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">CTR (search)</div>
          <div className="mt-2 text-lg font-semibold">4.8%</div>
        </div>
      </div>
    </div>
  );
}
