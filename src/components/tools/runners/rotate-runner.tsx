"use client";

import * as React from "react";
import { Loader2, RotateCw, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FileDropzone } from "@/components/tools/file-dropzone";
import { rotatePdf, getPdfPageCount } from "@/lib/pdf/engines";
import { downloadBlob } from "@/lib/utils";
import { toast } from "sonner";

export function RotateRunner() {
  const [files, setFiles] = React.useState<File[]>([]);
  const [angle, setAngle] = React.useState<90 | 180 | 270>(90);
  const [pagesInput, setPagesInput] = React.useState("");
  const [count, setCount] = React.useState(0);
  const [busy, setBusy] = React.useState(false);

  React.useEffect(() => {
    (async () => {
      if (files[0]) setCount(await getPdfPageCount(files[0])); else setCount(0);
    })();
  }, [files]);

  const run = async () => {
    if (!files[0]) return toast.error("Add a PDF");
    setBusy(true);
    try {
      const pages = pagesInput.trim()
        ? pagesInput.split(",").map((p) => parseInt(p.trim())).filter(Boolean)
        : undefined;
      const data = await rotatePdf(files[0], angle, pages);
      downloadBlob(data, files[0].name.replace(/\.pdf$/i, "-rotated.pdf"), "application/pdf");
      toast.success("Rotated and downloaded");
    } catch (e: any) {
      toast.error(e?.message || "Failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      <FileDropzone files={files} onFiles={setFiles} hint="Drop a PDF to rotate" />
      {count > 0 && <div className="text-sm text-muted-foreground">PDF has {count} pages.</div>}

      <div className="rounded-2xl border border-border bg-card p-5 space-y-4">
        <div>
          <Label className="text-xs">Angle</Label>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {([90, 180, 270] as const).map((a) => (
              <button
                key={a}
                onClick={() => setAngle(a)}
                className={`rounded-xl border-2 p-3 text-sm font-semibold transition-all ${
                  angle === a ? "border-primary bg-primary/5" : "border-border hover:border-primary/40"
                }`}
              >
                {a}°
              </button>
            ))}
          </div>
        </div>
        <div>
          <Label className="text-xs">Pages (leave empty for all)</Label>
          <Input className="mt-2" placeholder="e.g. 1, 3, 5" value={pagesInput} onChange={(e) => setPagesInput(e.target.value)} />
        </div>
      </div>

      <Button onClick={run} disabled={busy || !files.length} variant="gradient" size="lg" className="w-full">
        {busy ? <><Loader2 className="h-4 w-4 animate-spin" /> Rotating…</> : <><RotateCw className="h-4 w-4" /> Rotate & Download</>}
      </Button>
    </div>
  );
}
