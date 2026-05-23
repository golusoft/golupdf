"use client";

import * as React from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ToolCard } from "@/components/tools/tool-card";
import { tools, categories, categoryMeta, type ToolCategory } from "@/data/tools";

export function ToolsBrowser() {
  const [q, setQ] = React.useState("");
  const [active, setActive] = React.useState<ToolCategory | "all">("all");

  const filtered = React.useMemo(() => {
    return tools.filter((t) => {
      const matchesCat = active === "all" || t.category === active;
      if (!q.trim()) return matchesCat;
      const lc = q.toLowerCase();
      return (
        matchesCat &&
        (t.name.toLowerCase().includes(lc) ||
          t.tagline.toLowerCase().includes(lc) ||
          t.keywords.some((k) => k.includes(lc)))
      );
    });
  }, [q, active]);

  return (
    <div>
      <div className="glass-strong sticky top-20 z-20 -mx-4 mb-8 rounded-2xl px-4 py-3 sm:-mx-6 sm:px-6">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search 30+ tools…"
              className="h-11 pl-9"
            />
          </div>
          <div className="-mx-1 flex flex-wrap gap-1.5 overflow-x-auto px-1 scrollbar-thin">
            <button
              onClick={() => setActive("all")}
              className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-all ${
                active === "all"
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-background hover:border-primary/40"
              }`}
            >
              All ({tools.length})
            </button>
            {categories.map((c) => {
              const count = tools.filter((t) => t.category === c).length;
              return (
                <button
                  key={c}
                  onClick={() => setActive(c)}
                  className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-all ${
                    active === c
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-background hover:border-primary/40"
                  }`}
                >
                  {categoryMeta[c].label} ({count})
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="py-20 text-center text-muted-foreground">
          No tools match your search. Try a different keyword.
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((t) => (
            <ToolCard key={t.slug} tool={t} />
          ))}
        </div>
      )}
    </div>
  );
}
