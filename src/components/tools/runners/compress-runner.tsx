"use client";

import * as React from "react";
import JSZip from "jszip";
import { Download, Loader2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FileDropzone } from "@/components/tools/file-dropzone";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { compressPdf, type CompressLevel } from "@/lib/pdf/engines";
import { downloadBlob, formatBytes } from "@/lib/utils";
import { toast } from "sonner";

interface Result {
  name: string;
  before: number;
  after: number;
  data: Uint8Array;
}

export function CompressRunner() {
  const [files, setFiles] = React.useState<File[]>([]);
  const [level, setLevel] = React.useState<CompressLevel>("balanced");
  const [targetKb, setTargetKb] = React.useState<number | null>(null);
  const [busy, setBusy] = React.useState(false);
  const [progress, setProgress] = React.useState(0);
  const [results, setResults] = React.useState<Result[]>([]);

  const run = async () => {
    if (!files.length) return toast.error("Add a PDF first");
    setBusy(true);
    setResults([]);
    setProgress(0);
    const out: Result[] = [];
    try {
      for (let i = 0; i < files.length; i++) {
        const f = files[i];
        let chosen: CompressLevel = level;
        let data = await compressPdf(f, chosen);
        // If a target size is set, escalate progressively
        if (targetKb && data.byteLength > targetKb * 1024) {
          if (chosen !== "balanced") {
            data = await compressPdf(f, "balanced");
          }
          if (data.byteLength > targetKb * 1024) {
            data = await compressPdf(f, "extreme");
          }
        }
        out.push({ name: f.name.replace(/\.pdf$/i, "-compressed.pdf"), before: f.size, after: data.byteLength, data });
        setProgress(Math.round(((i + 1) / files.length) * 100));
      }
      setResults(out);
      toast.success(`Compressed ${out.length} file${out.length > 1 ? "s" : ""}`);
    } catch (e: any) {
      toast.error(e?.message || "Compression failed");
    } finally {
      setBusy(false);
    }
  };

  const downloadAllZip = async () => {
    if (results.length === 1) {
      return downloadBlob(results[0].data, results[0].name, "application/pdf");
    }
    const zip = new JSZip();
    results.forEach((r) => zip.file(r.name, r.data));
    const blob = await zip.generateAsync({ type: "blob" });
    downloadBlob(blob, "compressed-pdfs.zip", "application/zip");
  };

  return (
    <div className="space-y-6">
      <FileDropzone files={files} onFiles={setFiles} multiple maxFiles={20} />

      <div className="rounded-2xl border border-border bg-card p-5">
        <Tabs value={targetKb ? "target" : "preset"} onValueChange={(v) => setTargetKb(v === "target" ? 100 : null)}>
          <TabsList>
            <TabsTrigger value="preset">Quality preset</TabsTrigger>
            <TabsTrigger value="target">Target size (KB)</TabsTrigger>
          </TabsList>
          <TabsContent value="preset" className="space-y-4">
            <div className="grid grid-cols-3 gap-2">
              {(["high", "balanced", "extreme"] as CompressLevel[]).map((l) => (
                <button
                  key={l}
                  onClick={() => setLevel(l)}
                  className={`rounded-xl border-2 p-4 text-left transition-all ${
                    level === l ? "border-primary bg-primary/5" : "border-border hover:border-primary/40"
                  }`}
                >
                  <div className="text-sm font-semibold capitalize">{l}</div>
                  <div className="mt-1 text-xs text-muted-foreground">
                    {l === "high" ? "Best quality, smaller" : l === "balanced" ? "Recommended" : "Smallest size"}
                  </div>
                </button>
              ))}
            </div>
          </TabsContent>
          <TabsContent value="target">
            <Label className="text-xs">Target size in KB</Label>
            <Input
              type="number"
              min={20}
              value={targetKb ?? 100}
              onChange={(e) => setTargetKb(parseInt(e.target.value || "0"))}
              className="mt-2 max-w-xs"
            />
            <p className="mt-2 text-xs text-muted-foreground">
              We'll automatically pick the lowest preset needed to hit your target.
            </p>
          </TabsContent>
        </Tabs>
      </div>

      <Button onClick={run} disabled={busy || !files.length} variant="gradient" size="lg" className="w-full">
        {busy ? <><Loader2 className="h-4 w-4 animate-spin" /> Compressing…</> : <><Sparkles className="h-4 w-4" /> Compress {files.length || ""}</>}
      </Button>

      {busy && <Progress value={progress} />}

      {results.length > 0 && (
        <div className="rounded-2xl border border-border bg-card p-5">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-sm font-semibold">Results</h3>
            <Button size="sm" variant="gradient" onClick={downloadAllZip}>
              <Download className="h-4 w-4" />
              {results.length === 1 ? "Download" : "Download ZIP"}
            </Button>
          </div>
          <div className="divide-y divide-border">
            {results.map((r) => {
              const saved = Math.max(0, Math.round((1 - r.after / r.before) * 100));
              return (
                <div key={r.name} className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0">
                    <div className="truncate text-sm font-medium">{r.name}</div>
                    <div className="text-xs text-muted-foreground">
                      {formatBytes(r.before)} → <span className="font-semibold text-foreground">{formatBytes(r.after)}</span>
                      <span className="ml-2 rounded-full bg-emerald-500/15 px-2 py-0.5 text-emerald-600 dark:text-emerald-400">−{saved}%</span>
                    </div>
                  </div>
                  <Button size="sm" variant="outline" onClick={() => downloadBlob(r.data, r.name, "application/pdf")}>
                    <Download className="h-4 w-4" /> Download
                  </Button>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
