"use client";

import * as React from "react";
import { ArrowDown, ArrowUp, Image as ImageIcon, Loader2, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FileDropzone } from "@/components/tools/file-dropzone";
import { imagesToPdf, type PageSize } from "@/lib/pdf/engines";
import { downloadBlob } from "@/lib/utils";
import { toast } from "sonner";

export function JpgToPdfRunner() {
  const [files, setFiles] = React.useState<File[]>([]);
  const [pageSize, setPageSize] = React.useState<PageSize>("A4");
  const [orientation, setOrientation] = React.useState<"portrait" | "landscape">("portrait");
  const [busy, setBusy] = React.useState(false);

  const move = (idx: number, dir: -1 | 1) => {
    const next = [...files];
    const j = idx + dir;
    if (j < 0 || j >= next.length) return;
    [next[idx], next[j]] = [next[j], next[idx]];
    setFiles(next);
  };

  const run = async () => {
    if (!files.length) return toast.error("Add at least one image");
    setBusy(true);
    try {
      const data = await imagesToPdf(files, { pageSize, orientation });
      downloadBlob(data, "images.pdf", "application/pdf");
      toast.success("PDF created");
    } catch (e: any) {
      toast.error(e?.message || "Failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      <FileDropzone
        files={[]}
        onFiles={(fs) => setFiles((prev) => [...prev, ...fs])}
        accept={{ "image/jpeg": [".jpg", ".jpeg"], "image/png": [".png"], "image/webp": [".webp"] }}
        multiple
        hint="Drop JPG, PNG, or WebP images"
      />

      {files.length > 0 && (
        <div className="rounded-2xl border border-border bg-card p-5">
          <div className="mb-3 text-sm font-semibold">Order ({files.length})</div>
          <ul className="space-y-2">
            {files.map((f, i) => (
              <li key={i} className="flex items-center gap-3 rounded-xl border border-border bg-background px-3 py-2">
                <span className="grid h-7 w-7 place-items-center rounded-md bg-primary/10 text-xs font-bold text-primary">{i + 1}</span>
                <span className="flex-1 truncate text-sm font-medium">{f.name}</span>
                <Button size="icon" variant="ghost" onClick={() => move(i, -1)}><ArrowUp className="h-4 w-4" /></Button>
                <Button size="icon" variant="ghost" onClick={() => move(i, 1)}><ArrowDown className="h-4 w-4" /></Button>
                <Button size="icon" variant="ghost" onClick={() => setFiles(files.filter((_, j) => j !== i))}><Trash2 className="h-4 w-4" /></Button>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="grid gap-4 rounded-2xl border border-border bg-card p-5 sm:grid-cols-2">
        <div>
          <Label className="text-xs">Page size</Label>
          <Select value={pageSize} onValueChange={(v: PageSize) => setPageSize(v)}>
            <SelectTrigger className="mt-2"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="A4">A4</SelectItem>
              <SelectItem value="Letter">US Letter</SelectItem>
              <SelectItem value="Legal">US Legal</SelectItem>
              <SelectItem value="Auto">Auto (fit image)</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label className="text-xs">Orientation</Label>
          <Select value={orientation} onValueChange={(v: any) => setOrientation(v)}>
            <SelectTrigger className="mt-2"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="portrait">Portrait</SelectItem>
              <SelectItem value="landscape">Landscape</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <Button onClick={run} disabled={busy || !files.length} variant="gradient" size="lg" className="w-full">
        {busy ? <><Loader2 className="h-4 w-4 animate-spin" /> Building…</> : <><ImageIcon className="h-4 w-4" /> Convert {files.length} to PDF</>}
      </Button>
    </div>
  );
}
