"use client";

import * as React from "react";
import { Loader2, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FileDropzone } from "@/components/tools/file-dropzone";
import { removePages, getPdfPageCount } from "@/lib/pdf/engines";
import { downloadBlob } from "@/lib/utils";
import { toast } from "sonner";

export function RemovePagesRunner() {
  const [files, setFiles] = React.useState<File[]>([]);
  const [count, setCount] = React.useState(0);
  const [pages, setPages] = React.useState("");
  const [busy, setBusy] = React.useState(false);

  React.useEffect(() => {
    (async () => {
      if (files[0]) setCount(await getPdfPageCount(files[0])); else setCount(0);
    })();
  }, [files]);

  const run = async () => {
    if (!files[0]) return toast.error("Add a PDF");
    const list = pages.split(",").map((p) => parseInt(p.trim())).filter(Boolean);
    if (!list.length) return toast.error("Specify pages to remove");
    setBusy(true);
    try {
      const data = await removePages(files[0], list);
      downloadBlob(data, files[0].name.replace(/\.pdf$/i, "-cleaned.pdf"), "application/pdf");
      toast.success("Pages removed");
    } catch (e: any) {
      toast.error(e?.message || "Failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      <FileDropzone files={files} onFiles={setFiles} />
      {count > 0 && <div className="text-sm text-muted-foreground">PDF has {count} pages.</div>}
      <div className="rounded-2xl border border-border bg-card p-5">
        <Label className="text-xs">Pages to remove (comma-separated)</Label>
        <Input value={pages} onChange={(e) => setPages(e.target.value)} className="mt-2" placeholder="2, 4, 7" />
      </div>
      <Button onClick={run} disabled={busy || !files.length} variant="gradient" size="lg" className="w-full">
        {busy ? <><Loader2 className="h-4 w-4 animate-spin" /> Removing…</> : <><Trash2 className="h-4 w-4" /> Remove pages</>}
      </Button>
    </div>
  );
}
