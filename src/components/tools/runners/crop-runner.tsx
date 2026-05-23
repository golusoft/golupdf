"use client";

import * as React from "react";
import { Crop, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FileDropzone } from "@/components/tools/file-dropzone";
import { PDFDocument } from "pdf-lib";
import { downloadBlob } from "@/lib/utils";
import { toast } from "sonner";

export function CropRunner() {
  const [files, setFiles] = React.useState<File[]>([]);
  const [margin, setMargin] = React.useState(20);
  const [busy, setBusy] = React.useState(false);

  const run = async () => {
    if (!files[0]) return toast.error("Add a PDF");
    setBusy(true);
    try {
      const src = await PDFDocument.load(await files[0].arrayBuffer(), { ignoreEncryption: true });
      const out = await PDFDocument.create();
      for (const idx of src.getPageIndices()) {
        const [page] = await out.copyPages(src, [idx]);
        const { width, height } = page.getSize();
        const m = margin;
        page.setCropBox(m, m, Math.max(1, width - m * 2), Math.max(1, height - m * 2));
        page.setMediaBox(m, m, Math.max(1, width - m * 2), Math.max(1, height - m * 2));
        out.addPage(page);
      }
      const data = await out.save();
      downloadBlob(data, files[0].name.replace(/\.pdf$/i, "-cropped.pdf"), "application/pdf");
      toast.success("Cropped");
    } catch (e: any) {
      toast.error(e?.message || "Failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      <FileDropzone files={files} onFiles={setFiles} />
      <div className="rounded-2xl border border-border bg-card p-5">
        <Label className="text-xs">Margin to crop on every side (pt)</Label>
        <Input type="number" min={0} value={margin} onChange={(e) => setMargin(+e.target.value)} className="mt-2 max-w-xs" />
      </div>
      <Button onClick={run} disabled={busy || !files.length} variant="gradient" size="lg" className="w-full">
        {busy ? <><Loader2 className="h-4 w-4 animate-spin" /> Cropping…</> : <><Crop className="h-4 w-4" /> Crop pages</>}
      </Button>
    </div>
  );
}
