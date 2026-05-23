"use client";

import * as React from "react";
import { Hash, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FileDropzone } from "@/components/tools/file-dropzone";
import { addPageNumbers, type PageNumberPos } from "@/lib/pdf/engines";
import { downloadBlob } from "@/lib/utils";
import { toast } from "sonner";

export function PageNumbersRunner() {
  const [files, setFiles] = React.useState<File[]>([]);
  const [position, setPosition] = React.useState<PageNumberPos>("bottom-center");
  const [fontSize, setFontSize] = React.useState(11);
  const [startPage, setStartPage] = React.useState(1);
  const [startNumber, setStartNumber] = React.useState(1);
  const [format, setFormat] = React.useState<"n" | "n_of_total" | "page_n">("n_of_total");
  const [busy, setBusy] = React.useState(false);

  const run = async () => {
    if (!files[0]) return toast.error("Add a PDF");
    setBusy(true);
    try {
      const data = await addPageNumbers(files[0], { position, fontSize, startPage, startNumber, format });
      downloadBlob(data, files[0].name.replace(/\.pdf$/i, "-numbered.pdf"), "application/pdf");
      toast.success("Page numbers added");
    } catch (e: any) {
      toast.error(e?.message || "Failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      <FileDropzone files={files} onFiles={setFiles} />
      <div className="grid gap-4 rounded-2xl border border-border bg-card p-5 sm:grid-cols-2">
        <div>
          <Label className="text-xs">Position</Label>
          <Select value={position} onValueChange={(v: PageNumberPos) => setPosition(v)}>
            <SelectTrigger className="mt-2"><SelectValue /></SelectTrigger>
            <SelectContent>
              {(["bottom-center","bottom-left","bottom-right","top-center","top-left","top-right"] as PageNumberPos[]).map((p) => (
                <SelectItem key={p} value={p}>{p.replace("-", " ")}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label className="text-xs">Format</Label>
          <Select value={format} onValueChange={(v: any) => setFormat(v)}>
            <SelectTrigger className="mt-2"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="n">1, 2, 3</SelectItem>
              <SelectItem value="n_of_total">1 / 10</SelectItem>
              <SelectItem value="page_n">Page 1</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label className="text-xs">Font size</Label>
          <Input type="number" min={6} max={48} value={fontSize} onChange={(e) => setFontSize(parseInt(e.target.value))} className="mt-2" />
        </div>
        <div>
          <Label className="text-xs">Start page</Label>
          <Input type="number" min={1} value={startPage} onChange={(e) => setStartPage(parseInt(e.target.value))} className="mt-2" />
        </div>
        <div>
          <Label className="text-xs">Starting number</Label>
          <Input type="number" min={1} value={startNumber} onChange={(e) => setStartNumber(parseInt(e.target.value))} className="mt-2" />
        </div>
      </div>
      <Button onClick={run} disabled={busy || !files.length} variant="gradient" size="lg" className="w-full">
        {busy ? <><Loader2 className="h-4 w-4 animate-spin" /> Working…</> : <><Hash className="h-4 w-4" /> Add page numbers</>}
      </Button>
    </div>
  );
}
