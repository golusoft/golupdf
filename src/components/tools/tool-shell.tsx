import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ToolDefinition } from "@/data/tools";
import { Badge } from "@/components/ui/badge";
import { categoryMeta } from "@/data/tools";

export function ToolShell({
  tool,
  children,
}: {
  tool: ToolDefinition;
  children: React.ReactNode;
}) {
  return (
    <div className="container py-8 md:py-12">
      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-1 text-xs text-muted-foreground">
        <Link href="/" className="hover:text-foreground">Home</Link>
        <ChevronRight className="h-3 w-3" />
        <Link href="/tools" className="hover:text-foreground">Tools</Link>
        <ChevronRight className="h-3 w-3" />
        <Link href={`/categories/${tool.category}`} className="hover:text-foreground">
          {categoryMeta[tool.category].label}
        </Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-foreground">{tool.name}</span>
      </nav>

      {/* Hero */}
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3">
            <span className={`grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br ${tool.color} text-white shadow-lg`}>
              <tool.icon className="h-5 w-5" />
            </span>
            <Badge variant="outline">{categoryMeta[tool.category].label}</Badge>
          </div>
          <h1 className="mt-4 text-balance text-3xl font-bold tracking-tight md:text-5xl">{tool.name}</h1>
          <p className="mt-3 max-w-2xl text-base text-muted-foreground md:text-lg">{tool.tagline}</p>
        </div>
      </div>

      {/* Tool surface */}
      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">{children}</div>
        <aside className="space-y-6 lg:col-span-4">
          {/* Features */}
          <div className="rounded-2xl border border-border bg-card p-5">
            <h2 className="mb-3 text-sm font-semibold">Features</h2>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {tool.features.map((f) => (
                <li key={f} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
          {/* How to */}
          <div className="rounded-2xl border border-border bg-card p-5">
            <h2 className="mb-3 text-sm font-semibold">How to use</h2>
            <ol className="space-y-2 text-sm text-muted-foreground">
              {tool.howTo.map((s, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-primary/10 text-[10px] font-bold text-primary">
                    {i + 1}
                  </span>
                  {s}
                </li>
              ))}
            </ol>
          </div>
        </aside>
      </div>
    </div>
  );
}
