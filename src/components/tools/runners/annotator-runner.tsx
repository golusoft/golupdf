"use client";

import * as React from "react";
import { Highlighter, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { FileDropzone } from "@/components/tools/file-dropzone";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { downloadBlob } from "@/lib/utils";
import { toast } from "sonner";

export function AnnotatorRunner() {
  const [files, setFiles] = React.useState<File[]>([]);
  const [page, setPage] = React.useState(1);
  const [x, setX] = React.useState(60);
  const [y, setY] = React.useState(120);
  const [note, setNote] = React.useState("Important: please review.");
  const [busy, setBusy] = React.useState(false);

  const run = async () => {
    if (!files[0]) return toast.error("Add a PDF");
    if (!note.trim()) return toast.error("Add a note");
    setBusy(true);
    try {
      const doc = await PDFDocument.load(await files[0].arrayBuffer(), { ignoreEncryption: true });
      const idx = Math.max(1, Math.min(page, doc.getPageCount())) - 1;
      const p = doc.getPage(idx);
      const font = await doc.embedFont(StandardFonts.Helvetica);
      const lines = note.split("\n");
      const lineHeight = 14;
      const padding = 10;
      const widest = Math.max(...lines.map((l) => font.widthOfTextAtSize(l, 11)));
      p.drawRectangle({
        x: x - padding,
        y: y - lineHeight * lines.length - padding / 2,
        width: widest + padding * 2,
        height: lineHeight * lines.length + padding,
        color: rgb(1, 0.95, 0.6),
        opacity: 0.85,
        borderColor: rgb(0.9, 0.8, 0.2),
        borderWidth: 1,
      });
      lines.forEach((l, i) => {
        p.drawText(l, {
          x,
          y: y - i * lineHeight,
          size: 11,
          font,
          color: rgb(0.1, 0.1, 0.1),
        });
      });
      const out = await doc.save();
      downloadBlob(out, files[0].name.replace(/\.pdf$/i, "-annotated.pdf"), "application/pdf");
      toast.success("Annotation added");
    } catch (e: any) {
      toast.error(e?.message || "Failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      <FileDropzone files={files} onFiles={setFiles} />
      <div className="grid gap-4 rounded-2xl border border-border bg-card p-5 sm:grid-cols-3">
        <div><Label className="text-xs">Page</Label><Input type="number" min={1} value={page} onChange={(e) => setPage(+e.target.value)} className="mt-2" /></div>
        <div><Label className="text-xs">X</Label><Input type="number" value={x} onChange={(e) => setX(+e.target.value)} className="mt-2" /></div>
        <div><Label className="text-xs">Y</Label><Input type="number" value={y} onChange={(e) => setY(+e.target.value)} className="mt-2" /></div>
        <div className="sm:col-span-3"><Label className="text-xs">Sticky note</Label><Textarea value={note} onChange={(e) => setNote(e.target.value)} rows={3} className="mt-2" /></div>
      </div>
      <Button onClick={run} disabled={busy || !files.length} variant="gradient" size="lg" className="w-full">
        {busy ? <><Loader2 className="h-4 w-4 animate-spin" /> Saving…</> : <><Highlighter className="h-4 w-4" /> Add annotation</>}
      </Button>
    </div>
  );
}
