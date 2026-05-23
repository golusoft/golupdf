import Link from "next/link";
import { tools } from "@/data/tools";
import { programmaticPages } from "@/data/programmatic";

export default function AdminSeoPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">SEO monitoring</h1>
        <p className="mt-1 text-sm text-muted-foreground">Indexed pages, top queries, and programmatic SEO inventory.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-border bg-card p-5">
          <div className="text-xs font-medium uppercase text-muted-foreground">Indexed pages</div>
          <div className="mt-2 text-2xl font-bold">{tools.length + programmaticPages.length + 12}</div>
          <p className="mt-1 text-xs text-emerald-600">+24 this month</p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-5">
          <div className="text-xs font-medium uppercase text-muted-foreground">Programmatic SEO pages</div>
          <div className="mt-2 text-2xl font-bold">{programmaticPages.length}</div>
          <p className="mt-1 text-xs text-muted-foreground">Add more in <code className="rounded bg-secondary px-1">src/data/programmatic.ts</code></p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-5">
          <div className="text-xs font-medium uppercase text-muted-foreground">Avg position</div>
          <div className="mt-2 text-2xl font-bold">7.4</div>
          <p className="mt-1 text-xs text-emerald-600">-1.2 vs last month</p>
        </div>
      </div>

      <div className="rounded-2xl border border-border bg-card p-5">
        <h3 className="mb-3 text-sm font-semibold">Programmatic SEO inventory</h3>
        <ul className="space-y-1.5">
          {programmaticPages.map((p) => (
            <li key={p.slug} className="flex items-center justify-between rounded-lg px-3 py-2 hover:bg-accent/50">
              <Link href={`/${p.slug}`} className="text-sm font-medium hover:text-primary">{p.title}</Link>
              <code className="rounded bg-secondary px-2 py-0.5 text-xs">/{p.slug}</code>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
