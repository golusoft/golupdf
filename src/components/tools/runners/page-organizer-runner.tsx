"use client";

import * as React from "react";
import { ArrowDown, ArrowUp, Copy, Loader2, RotateCw, Save, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FileDropzone } from "@/components/tools/file-dropzone";
import { PDFDocument, degrees } from "pdf-lib";
import { downloadBlob } from "@/lib/utils";
import { toast } from "sonner";

interface PageItem {
  origIndex: number;
  rotation: number; // 0, 90, 180, 270
  uid: string;
}

export function PageOrganizerRunner() {
  const [files, setFiles] = React.useState<File[]>([]);
  const [pages, setPages] = React.useState<PageItem[]>([]);
  const [busy, setBusy] = React.useState(false);

  React.useEffect(() => {
    (async () => {
      if (!files[0]) {
        setPages([]);
        return;
      }
      const src = await PDFDocument.load(await files[0].arrayBuffer(), { ignoreEncryption: true });
      const items: PageItem[] = src.getPageIndices().map((i) => ({
        origIndex: i,
        rotation: src.getPage(i).getRotation().angle,
        uid: `${i}-${Math.random().toString(36).slice(2, 8)}`,
      }));
      setPages(items);
    })();
  }, [files]);

  const move = (idx: number, dir: -1 | 1) => {
    const next = [...pages];
    const j = idx + dir;
    if (j < 0 || j >= next.length) return;
    [next[idx], next[j]] = [next[j], next[idx]];
    setPages(next);
  };

  const rotate = (idx: number) => {
    const next = [...pages];
    next[idx] = { ...next[idx], rotation: (next[idx].rotation + 90) % 360 };
    setPages(next);
  };

  const dup = (idx: number) => {
    const next = [...pages];
    next.splice(idx + 1, 0, { ...pages[idx], uid: Math.random().toString(36).slice(2, 10) });
    setPages(next);
  };

  const remove = (idx: number) => setPages(pages.filter((_, i) => i !== idx));

  const save = async () => {
    if (!files[0] || !pages.length) return toast.error("Nothing to save");
    setBusy(true);
    try {
      const src = await PDFDocument.load(await files[0].arrayBuffer(), { ignoreEncryption: true });
      const out = await PDFDocument.create();
      for (const item of pages) {
        const [copied] = await out.copyPages(src, [item.origIndex]);
        copied.setRotation(degrees(item.rotation));
        out.addPage(copied);
      }
      const data = await out.save();
      downloadBlob(data, files[0].name.replace(/\.pdf$/i, "-organized.pdf"), "application/pdf");
      toast.success("Saved");
    } catch (e: any) {
      toast.error(e?.message || "Failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      <FileDropzone files={files} onFiles={setFiles} />

      {pages.length > 0 && (
        <div className="rounded-2xl border border-border bg-card p-5">
          <div className="mb-3 text-sm font-semibold">{pages.length} pages</div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {pages.map((p, i) => (
              <div key={p.uid} className="rounded-xl border border-border bg-background p-3">
                <div className="aspect-[3/4] rounded-lg border-2 border-dashed border-border bg-secondary/40 grid place-items-center text-xs text-muted-foreground">
                  Page {p.origIndex + 1}
                  <span className="block text-[10px]">rot {p.rotation}°</span>
                </div>
                <div className="mt-2 flex flex-wrap gap-1">
                  <Button size="icon" variant="ghost" onClick={() => move(i, -1)}><ArrowUp className="h-4 w-4" /></Button>
                  <Button size="icon" variant="ghost" onClick={() => move(i, 1)}><ArrowDown className="h-4 w-4" /></Button>
                  <Button size="icon" variant="ghost" onClick={() => rotate(i)}><RotateCw className="h-4 w-4" /></Button>
                  <Button size="icon" variant="ghost" onClick={() => dup(i)}><Copy className="h-4 w-4" /></Button>
                  <Button size="icon" variant="ghost" onClick={() => remove(i)}><Trash2 className="h-4 w-4" /></Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <Button onClick={save} disabled={busy || !pages.length} variant="gradient" size="lg" className="w-full">
        {busy ? <><Loader2 className="h-4 w-4 animate-spin" /> Saving…</> : <><Save className="h-4 w-4" /> Save organized PDF</>}
      </Button>
    </div>
  );
}
