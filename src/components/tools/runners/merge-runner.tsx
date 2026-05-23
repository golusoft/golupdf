"use client";

import * as React from "react";
import { ArrowDown, ArrowUp, Combine, Download, Loader2, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FileDropzone } from "@/components/tools/file-dropzone";
import { mergePdfs } from "@/lib/pdf/engines";
import { downloadBlob, formatBytes } from "@/lib/utils";
import { toast } from "sonner";

export function MergeRunner() {
  const [files, setFiles] = React.useState<File[]>([]);
  const [busy, setBusy] = React.useState(false);

  const move = (idx: number, dir: -1 | 1) => {
    const next = [...files];
    const j = idx + dir;
    if (j < 0 || j >= next.length) return;
    [next[idx], next[j]] = [next[j], next[idx]];
    setFiles(next);
  };

  const run = async () => {
    if (files.length < 2) return toast.error("Add at least 2 PDFs");
    setBusy(true);
    try {
      const data = await mergePdfs(files);
      downloadBlob(data, "merged.pdf", "application/pdf");
      toast.success("Merged successfully");
    } catch (e: any) {
      toast.error(e?.message || "Failed to merge");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      <FileDropzone files={[]} onFiles={(fs) => setFiles((prev) => [...prev, ...fs])} multiple hint="Drop PDFs to merge" />

      {files.length > 0 && (
        <div className="rounded-2xl border border-border bg-card p-5">
          <div className="mb-3 text-sm font-semibold">Order ({files.length})</div>
          <ul className="space-y-2">
            {files.map((f, i) => (
              <li key={i} className="flex items-center gap-3 rounded-xl border border-border bg-background px-3 py-2">
                <span className="grid h-7 w-7 place-items-center rounded-md bg-primary/10 text-xs font-bold text-primary">{i + 1}</span>
                <span className="flex-1 truncate text-sm font-medium">{f.name}</span>
                <span className="text-xs text-muted-foreground">{formatBytes(f.size)}</span>
                <Button size="icon" variant="ghost" onClick={() => move(i, -1)} aria-label="Move up"><ArrowUp className="h-4 w-4" /></Button>
                <Button size="icon" variant="ghost" onClick={() => move(i, 1)} aria-label="Move down"><ArrowDown className="h-4 w-4" /></Button>
                <Button size="icon" variant="ghost" onClick={() => setFiles(files.filter((_, j) => j !== i))} aria-label="Remove"><Trash2 className="h-4 w-4" /></Button>
              </li>
            ))}
          </ul>
        </div>
      )}

      <Button onClick={run} disabled={busy || files.length < 2} variant="gradient" size="lg" className="w-full">
        {busy ? <><Loader2 className="h-4 w-4 animate-spin" /> Merging…</> : <><Combine className="h-4 w-4" /> Merge {files.length} PDFs</>}
      </Button>
    </div>
  );
}
