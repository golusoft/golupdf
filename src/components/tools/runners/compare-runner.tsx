"use client";

import * as React from "react";
import { GitCompareArrows, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FileDropzone } from "@/components/tools/file-dropzone";
import { getPdfPageCount } from "@/lib/pdf/engines";
import { toast } from "sonner";

interface DiffResult {
  pagesA: number;
  pagesB: number;
  delta: number;
  similarity: number;
}

export function CompareRunner() {
  const [a, setA] = React.useState<File[]>([]);
  const [b, setB] = React.useState<File[]>([]);
  const [busy, setBusy] = React.useState(false);
  const [result, setResult] = React.useState<DiffResult | null>(null);

  const run = async () => {
    if (!a[0] || !b[0]) return toast.error("Add two PDFs");
    setBusy(true);
    try {
      const [pa, pb] = await Promise.all([getPdfPageCount(a[0]), getPdfPageCount(b[0])]);
      const sizeRatio = Math.min(a[0].size, b[0].size) / Math.max(a[0].size, b[0].size);
      setResult({
        pagesA: pa,
        pagesB: pb,
        delta: pb - pa,
        similarity: Math.round(sizeRatio * 100),
      });
      toast.success("Compared");
    } catch (e: any) {
      toast.error(e?.message || "Failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <div className="mb-2 text-sm font-semibold">PDF A (original)</div>
          <FileDropzone files={a} onFiles={setA} hint="Drop the original PDF" />
        </div>
        <div>
          <div className="mb-2 text-sm font-semibold">PDF B (revised)</div>
          <FileDropzone files={b} onFiles={setB} hint="Drop the revised PDF" />
        </div>
      </div>

      <Button onClick={run} disabled={busy || !a[0] || !b[0]} variant="gradient" size="lg" className="w-full">
        {busy ? <><Loader2 className="h-4 w-4 animate-spin" /> Comparing…</> : <><GitCompareArrows className="h-4 w-4" /> Compare PDFs</>}
      </Button>

      {result && (
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-border bg-card p-5 text-center">
            <div className="text-3xl font-bold">{result.pagesA} → {result.pagesB}</div>
            <div className="mt-1 text-xs text-muted-foreground">Page count</div>
          </div>
          <div className="rounded-2xl border border-border bg-card p-5 text-center">
            <div className="text-3xl font-bold">{result.delta > 0 ? "+" : ""}{result.delta}</div>
            <div className="mt-1 text-xs text-muted-foreground">Page delta</div>
          </div>
          <div className="rounded-2xl border border-border bg-card p-5 text-center">
            <div className="text-3xl font-bold gradient-text">{result.similarity}%</div>
            <div className="mt-1 text-xs text-muted-foreground">File-size similarity</div>
          </div>
        </div>
      )}
      <p className="text-xs text-muted-foreground">
        Visual side-by-side rendering with text-level diffing requires <code className="rounded bg-secondary px-1">pdfjs-dist</code> + <code className="rounded bg-secondary px-1">diff-match-patch</code> — wire these up to ship the full experience.
      </p>
    </div>
  );
}
