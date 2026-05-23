"use client";

import * as React from "react";
import JSZip from "jszip";
import { Download, Loader2, Scissors } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FileDropzone } from "@/components/tools/file-dropzone";
import { splitPdf, type SplitMode, getPdfPageCount } from "@/lib/pdf/engines";
import { downloadBlob } from "@/lib/utils";
import { toast } from "sonner";

function parseRanges(s: string): Array<[number, number]> {
  return s
    .split(",")
    .map((p) => p.trim())
    .filter(Boolean)
    .map((p) => {
      const [a, b] = p.split("-").map((x) => parseInt(x.trim()));
      const start = a;
      const end = isNaN(b) ? a : b;
      return [start, end] as [number, number];
    })
    .filter(([a, b]) => !isNaN(a) && !isNaN(b));
}

export function SplitRunner() {
  const [files, setFiles] = React.useState<File[]>([]);
  const [count, setCount] = React.useState<number>(0);
  const [mode, setMode] = React.useState<"every" | "ranges" | "extract">("ranges");
  const [rangesInput, setRangesInput] = React.useState("1-3, 4-6");
  const [extractInput, setExtractInput] = React.useState("1, 3, 5");
  const [busy, setBusy] = React.useState(false);

  React.useEffect(() => {
    (async () => {
      if (files[0]) setCount(await getPdfPageCount(files[0]));
      else setCount(0);
    })();
  }, [files]);

  const run = async () => {
    if (!files[0]) return toast.error("Add a PDF first");
    setBusy(true);
    try {
      let m: SplitMode;
      if (mode === "every") m = { kind: "every" };
      else if (mode === "ranges") m = { kind: "ranges", ranges: parseRanges(rangesInput) };
      else
        m = {
          kind: "extract",
          pages: extractInput
            .split(",")
            .map((p) => parseInt(p.trim()))
            .filter(Boolean),
        };

      const out = await splitPdf(files[0], m);
      if (!out.length) throw new Error("No pages to export");
      if (out.length === 1) {
        downloadBlob(out[0].data, out[0].name, "application/pdf");
      } else {
        const zip = new JSZip();
        out.forEach((o) => zip.file(o.name, o.data));
        const blob = await zip.generateAsync({ type: "blob" });
        downloadBlob(blob, "split.zip", "application/zip");
      }
      toast.success(`Created ${out.length} file${out.length > 1 ? "s" : ""}`);
    } catch (e: any) {
      toast.error(e?.message || "Split failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      <FileDropzone files={files} onFiles={setFiles} hint="Drop a PDF to split" />
      {count > 0 && <div className="text-sm text-muted-foreground">PDF has {count} pages.</div>}

      <div className="rounded-2xl border border-border bg-card p-5">
        <Tabs value={mode} onValueChange={(v) => setMode(v as any)}>
          <TabsList>
            <TabsTrigger value="ranges">By ranges</TabsTrigger>
            <TabsTrigger value="every">Every page</TabsTrigger>
            <TabsTrigger value="extract">Extract pages</TabsTrigger>
          </TabsList>
          <TabsContent value="ranges">
            <Label className="text-xs">Comma-separated ranges</Label>
            <Input value={rangesInput} onChange={(e) => setRangesInput(e.target.value)} className="mt-2" placeholder="1-3, 4-6, 7-9" />
            <p className="mt-2 text-xs text-muted-foreground">Each range becomes its own PDF.</p>
          </TabsContent>
          <TabsContent value="every">
            <p className="text-sm text-muted-foreground">Each page will be exported as a separate PDF.</p>
          </TabsContent>
          <TabsContent value="extract">
            <Label className="text-xs">Pages to extract</Label>
            <Input value={extractInput} onChange={(e) => setExtractInput(e.target.value)} className="mt-2" placeholder="1, 3, 5" />
            <p className="mt-2 text-xs text-muted-foreground">All extracted pages are combined into one PDF.</p>
          </TabsContent>
        </Tabs>
      </div>

      <Button onClick={run} disabled={busy || !files.length} variant="gradient" size="lg" className="w-full">
        {busy ? <><Loader2 className="h-4 w-4 animate-spin" /> Splitting…</> : <><Scissors className="h-4 w-4" /> Split PDF</>}
      </Button>
    </div>
  );
}
