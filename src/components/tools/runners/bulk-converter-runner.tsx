"use client";

import * as React from "react";
import JSZip from "jszip";
import { Boxes, Download, Loader2, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { FileDropzone } from "@/components/tools/file-dropzone";
import { compressPdf, mergePdfs } from "@/lib/pdf/engines";
import { downloadBlob } from "@/lib/utils";
import { toast } from "sonner";

type Op = "compress" | "merge";

export function BulkConverterRunner() {
  const [files, setFiles] = React.useState<File[]>([]);
  const [op, setOp] = React.useState<Op>("compress");
  const [progress, setProgress] = React.useState(0);
  const [busy, setBusy] = React.useState(false);

  const run = async () => {
    if (!files.length) return toast.error("Add files");
    setBusy(true);
    setProgress(0);
    try {
      if (op === "merge") {
        const data = await mergePdfs(files);
        downloadBlob(data, "merged.pdf", "application/pdf");
        toast.success("Merged");
      } else {
        const zip = new JSZip();
        for (let i = 0; i < files.length; i++) {
          const data = await compressPdf(files[i], "balanced");
          zip.file(files[i].name.replace(/\.pdf$/i, "-compressed.pdf"), data);
          setProgress(Math.round(((i + 1) / files.length) * 100));
        }
        const blob = await zip.generateAsync({ type: "blob" });
        downloadBlob(blob, "bulk.zip", "application/zip");
        toast.success("Done");
      }
    } catch (e: any) {
      toast.error(e?.message || "Failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      <FileDropzone files={[]} onFiles={(fs) => setFiles((p) => [...p, ...fs])} multiple />
      {files.length > 0 && (
        <div className="rounded-2xl border border-border bg-card p-5">
          <div className="mb-3 text-sm font-semibold">Queue ({files.length})</div>
          <ul className="max-h-60 space-y-1.5 overflow-auto pr-2 scrollbar-thin">
            {files.map((f, i) => (
              <li key={i} className="flex items-center justify-between gap-2 rounded-lg border border-border bg-background px-3 py-2 text-sm">
                <span className="truncate">{f.name}</span>
                <Button size="icon" variant="ghost" onClick={() => setFiles(files.filter((_, j) => j !== i))}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </li>
            ))}
          </ul>
        </div>
      )}
      <div className="rounded-2xl border border-border bg-card p-5">
        <Label className="text-xs">Operation</Label>
        <Select value={op} onValueChange={(v: Op) => setOp(v)}>
          <SelectTrigger className="mt-2"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="compress">Compress all</SelectItem>
            <SelectItem value="merge">Merge into one PDF</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <Button onClick={run} disabled={busy || !files.length} variant="gradient" size="lg" className="w-full">
        {busy ? <><Loader2 className="h-4 w-4 animate-spin" /> Working…</> : <><Boxes className="h-4 w-4" /> Run on {files.length} files</>}
      </Button>
      {busy && <Progress value={progress} />}
    </div>
  );
}
