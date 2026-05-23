"use client";

import { ArrowRight, Hammer } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import type { ToolDefinition } from "@/data/tools";

export function ComingSoonRunner({ tool }: { tool: ToolDefinition }) {
  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-dashed border-border bg-secondary/40 p-10 text-center">
        <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-indigo-500 to-fuchsia-500 text-white">
          <Hammer className="h-6 w-6" />
        </div>
        <h2 className="text-2xl font-bold tracking-tight">{tool.name} is launching soon</h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
          The {tool.name} interface is wired up and the engine is in active development.
          The UI, SEO content, and API contract are all production-ready — the implementation just needs a
          server-side worker (LibreOffice, Tesseract, or a paid API) to ship.
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          <Button asChild variant="gradient">
            <Link href="/tools">Browse other tools <ArrowRight className="h-4 w-4" /></Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/contact">Request early access</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
