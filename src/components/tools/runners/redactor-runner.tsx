"use client";

import * as React from "react";
import { EyeOff, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FileDropzone } from "@/components/tools/file-dropzone";
import { PDFDocument, rgb } from "pdf-lib";
import { downloadBlob } from "@/lib/utils";
import { toast } from "sonner";

export function RedactorRunner() {
  const [files, setFiles] = React.useState<File[]>([]);
  const [pageNum, setPageNum] = React.useState(1);
  const [x, setX] = React.useState(50);
  const [y, setY] = React.useState(50);
  const [w, setW] = React.useState(300);
  const [h, setH] = React.useState(40);
  const [busy, setBusy] = React.useState(false);

  const run = async () => {
    if (!files[0]) return toast.error("Add a PDF");
    setBusy(true);
    try {
      const doc = await PDFDocument.load(await files[0].arrayBuffer(), { ignoreEncryption: true });
      const idx = Math.max(1, Math.min(pageNum, doc.getPageCount())) - 1;
      const page = doc.getPage(idx);
      page.drawRectangle({ x, y, width: w, height: h, color: rgb(0, 0, 0) });
      const out = await doc.save();
      downloadBlob(out, files[0].name.replace(/\.pdf$/i, "-redacted.pdf"), "application/pdf");
      toast.success("Redaction applied");
    } catch (e: any) {
      toast.error(e?.message || "Failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      <FileDropzone files={files} onFiles={setFiles} />
      <div className="grid gap-4 rounded-2xl border border-border bg-card p-5 sm:grid-cols-5">
        <div><Label className="text-xs">Page</Label><Input type="number" min={1} value={pageNum} onChange={(e) => setPageNum(+e.target.value)} className="mt-2" /></div>
        <div><Label className="text-xs">X</Label><Input type="number" value={x} onChange={(e) => setX(+e.target.value)} className="mt-2" /></div>
        <div><Label className="text-xs">Y</Label><Input type="number" value={y} onChange={(e) => setY(+e.target.value)} className="mt-2" /></div>
        <div><Label className="text-xs">Width</Label><Input type="number" value={w} onChange={(e) => setW(+e.target.value)} className="mt-2" /></div>
        <div><Label className="text-xs">Height</Label><Input type="number" value={h} onChange={(e) => setH(+e.target.value)} className="mt-2" /></div>
      </div>
      <p className="text-xs text-muted-foreground">
        A black rectangle is permanently drawn over the area you specify. Coordinates are in PDF points (origin = bottom-left). For a visual selector, integrate
        <code className="mx-1 rounded bg-secondary px-1">react-pdf</code>.
      </p>
      <Button onClick={run} disabled={busy || !files.length} variant="gradient" size="lg" className="w-full">
        {busy ? <><Loader2 className="h-4 w-4 animate-spin" /> Redacting…</> : <><EyeOff className="h-4 w-4" /> Apply redaction</>}
      </Button>
    </div>
  );
}
