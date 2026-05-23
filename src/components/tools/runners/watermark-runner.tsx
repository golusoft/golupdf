"use client";

import * as React from "react";
import { Droplets, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { FileDropzone } from "@/components/tools/file-dropzone";
import { addWatermark } from "@/lib/pdf/engines";
import { downloadBlob } from "@/lib/utils";
import { toast } from "sonner";

export function WatermarkRunner() {
  const [files, setFiles] = React.useState<File[]>([]);
  const [text, setText] = React.useState("CONFIDENTIAL");
  const [opacity, setOpacity] = React.useState(30);
  const [size, setSize] = React.useState(60);
  const [rotation, setRotation] = React.useState(45);
  const [tile, setTile] = React.useState(false);
  const [busy, setBusy] = React.useState(false);

  const run = async () => {
    if (!files[0]) return toast.error("Add a PDF");
    if (!text.trim()) return toast.error("Enter watermark text");
    setBusy(true);
    try {
      const data = await addWatermark(files[0], { text, opacity: opacity / 100, fontSize: size, rotation, tile });
      downloadBlob(data, files[0].name.replace(/\.pdf$/i, "-watermarked.pdf"), "application/pdf");
      toast.success("Watermark applied");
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
        <div className="sm:col-span-2">
          <Label className="text-xs">Watermark text</Label>
          <Input value={text} onChange={(e) => setText(e.target.value)} className="mt-2" />
        </div>
        <div>
          <Label className="text-xs">Opacity ({opacity}%)</Label>
          <Slider value={[opacity]} onValueChange={([v]) => setOpacity(v)} min={5} max={100} step={5} className="mt-3" />
        </div>
        <div>
          <Label className="text-xs">Font size ({size}px)</Label>
          <Slider value={[size]} onValueChange={([v]) => setSize(v)} min={20} max={140} step={4} className="mt-3" />
        </div>
        <div>
          <Label className="text-xs">Rotation ({rotation}°)</Label>
          <Slider value={[rotation]} onValueChange={([v]) => setRotation(v)} min={-90} max={90} step={5} className="mt-3" />
        </div>
        <div className="flex items-center justify-between rounded-xl border border-border bg-background px-4 py-3">
          <div>
            <Label className="text-sm">Tile across page</Label>
            <p className="text-xs text-muted-foreground">Repeat the watermark in a grid.</p>
          </div>
          <Switch checked={tile} onCheckedChange={setTile} />
        </div>
      </div>
      <Button onClick={run} disabled={busy || !files.length} variant="gradient" size="lg" className="w-full">
        {busy ? <><Loader2 className="h-4 w-4 animate-spin" /> Working…</> : <><Droplets className="h-4 w-4" /> Apply watermark</>}
      </Button>
    </div>
  );
}
