import Link from "next/link";
import { ArrowRight, TrendingUp } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { ToolDefinition } from "@/data/tools";
import { cn } from "@/lib/utils";

export function ToolCard({ tool, className }: { tool: ToolDefinition; className?: string }) {
  return (
    <Link
      href={`/tools/${tool.slug}`}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/5",
        className
      )}
    >
      <div className="flex items-start justify-between">
        <div className={`grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br ${tool.color} text-white shadow-lg shadow-black/5`}>
          <tool.icon className="h-5 w-5" />
        </div>
        {tool.trending && (
          <Badge variant="gradient" className="gap-1">
            <TrendingUp className="h-3 w-3" /> Trending
          </Badge>
        )}
        {tool.comingSoon && <Badge variant="outline">Soon</Badge>}
      </div>
      <h3 className="mt-4 text-base font-semibold">{tool.name}</h3>
      <p className="mt-1 line-clamp-2 flex-1 text-sm text-muted-foreground">{tool.tagline}</p>
      <div className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">
        Open <ArrowRight className="h-3.5 w-3.5" />
      </div>
    </Link>
  );
}
