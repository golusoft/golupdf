"use client";

import * as React from "react";
import { Loader2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FileDropzone } from "@/components/tools/file-dropzone";
import { toast } from "sonner";

interface SummaryResult {
  tldr: string;
  keyPoints: string[];
  outline: { heading: string; summary: string }[];
}

export function AiSummarizerRunner() {
  const [files, setFiles] = React.useState<File[]>([]);
  const [busy, setBusy] = React.useState(false);
  const [result, setResult] = React.useState<SummaryResult | null>(null);

  const run = async () => {
    if (!files[0]) return toast.error("Add a PDF");
    setBusy(true);
    try {
      const fd = new FormData();
      fd.append("file", files[0]);
      const res = await fetch("/api/ai/summarize", { method: "POST", body: fd });
      const json = await res.json();
      if (!res.ok) throw new Error(json?.error || "Failed");
      setResult(json);
      toast.success("Summary ready");
    } catch (e: any) {
      toast.error(e?.message || "Failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      <FileDropzone files={files} onFiles={setFiles} />
      <Button onClick={run} disabled={busy || !files.length} variant="gradient" size="lg" className="w-full">
        {busy ? <><Loader2 className="h-4 w-4 animate-spin" /> Reading…</> : <><Sparkles className="h-4 w-4" /> Summarize PDF</>}
      </Button>

      {result && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-border bg-card p-6">
            <h3 className="text-sm font-semibold text-primary">TL;DR</h3>
            <p className="mt-2 text-sm leading-relaxed">{result.tldr}</p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-6">
            <h3 className="text-sm font-semibold text-primary">Key points</h3>
            <ul className="mt-2 space-y-2 text-sm">
              {result.keyPoints.map((k, i) => (
                <li key={i} className="flex gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />{k}
                </li>
              ))}
            </ul>
          </div>
          {result.outline?.length > 0 && (
            <div className="rounded-2xl border border-border bg-card p-6">
              <h3 className="text-sm font-semibold text-primary">Section outline</h3>
              <div className="mt-3 space-y-3">
                {result.outline.map((s, i) => (
                  <div key={i}>
                    <div className="text-sm font-semibold">{s.heading}</div>
                    <p className="text-sm text-muted-foreground">{s.summary}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      <p className="text-xs text-muted-foreground">
        Initial release returns a deterministic structural summary. Connect an LLM provider in <code className="rounded bg-secondary px-1">/api/ai/summarize</code> to upgrade.
      </p>
    </div>
  );
}
