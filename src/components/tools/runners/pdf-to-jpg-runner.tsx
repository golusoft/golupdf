"use client";

import * as React from "react";
import JSZip from "jszip";
import { FileImage, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { FileDropzone } from "@/components/tools/file-dropzone";
import { pdfToImages } from "@/lib/pdf/engines";
import { downloadBlob } from "@/lib/utils";
import { toast } from "sonner";

export function PdfToJpgRunner() {
  const [files, setFiles] = React.useState<File[]>([]);
  const [quality, setQuality] = React.useState(92);
  const [busy, setBusy] = React.useState(false);

  const run = async () => {
    if (!files[0]) return toast.error("Add a PDF");
    setBusy(true);
    try {
      const out = await pdfToImages(files[0], { quality: quality / 100, scale: 2 });
      const zip = new JSZip();
      out.forEach((o) => zip.file(o.name, o.blob));
      const blob = await zip.generateAsync({ type: "blob" });
      downloadBlob(blob, files[0].name.replace(/\.pdf$/i, "-images.zip"), "application/zip");
      toast.success(`Exported ${out.length} images`);
    } catch (e: any) {
      toast.error(e?.message || "Conversion failed. Make sure pdfjs-dist is installed.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      <FileDropzone files={files} onFiles={setFiles} />
      <div className="rounded-2xl border border-border bg-card p-5">
        <Label className="text-xs">Quality ({quality}%)</Label>
        <Slider value={[quality]} onValueChange={([v]) => setQuality(v)} min={50} max={100} step={1} className="mt-3" />
        <p className="mt-2 text-xs text-muted-foreground">Higher quality = larger files. 90% is a great default.</p>
      </div>
      <Button onClick={run} disabled={busy || !files.length} variant="gradient" size="lg" className="w-full">
        {busy ? <><Loader2 className="h-4 w-4 animate-spin" /> Rendering…</> : <><FileImage className="h-4 w-4" /> Convert to JPG</>}
      </Button>
      <p className="text-xs text-muted-foreground">
        Note: rendering uses <code className="rounded bg-secondary px-1">pdfjs-dist</code> at runtime via CDN. Disable strict CSP to allow it.
      </p>
    </div>
  );
}
