"use client";

import * as React from "react";
import { Camera, Loader2, ScanLine } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PDFDocument } from "pdf-lib";
import { downloadBlob } from "@/lib/utils";
import { toast } from "sonner";

export function ScanRunner() {
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const [streamOn, setStreamOn] = React.useState(false);
  const [shots, setShots] = React.useState<string[]>([]);
  const [busy, setBusy] = React.useState(false);

  const start = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
      videoRef.current!.srcObject = stream;
      videoRef.current!.play();
      setStreamOn(true);
    } catch {
      toast.error("Camera access denied");
    }
  };

  const stop = () => {
    const v = videoRef.current;
    const stream = v?.srcObject as MediaStream | null;
    stream?.getTracks().forEach((t) => t.stop());
    setStreamOn(false);
  };

  const capture = () => {
    const v = videoRef.current!;
    const c = canvasRef.current!;
    c.width = v.videoWidth;
    c.height = v.videoHeight;
    c.getContext("2d")!.drawImage(v, 0, 0);
    const url = c.toDataURL("image/jpeg", 0.9);
    setShots((s) => [...s, url]);
  };

  const exportPdf = async () => {
    if (!shots.length) return toast.error("Capture at least one page");
    setBusy(true);
    try {
      const doc = await PDFDocument.create();
      for (const url of shots) {
        const blob = await (await fetch(url)).blob();
        const bytes = new Uint8Array(await blob.arrayBuffer());
        const img = await doc.embedJpg(bytes);
        const page = doc.addPage([img.width, img.height]);
        page.drawImage(img, { x: 0, y: 0, width: img.width, height: img.height });
      }
      const data = await doc.save();
      downloadBlob(data, "scan.pdf", "application/pdf");
      toast.success("PDF created");
    } catch (e: any) {
      toast.error(e?.message || "Failed");
    } finally {
      setBusy(false);
    }
  };

  React.useEffect(() => () => stop(), []);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-border bg-card p-5">
        <div className="aspect-video overflow-hidden rounded-xl border border-border bg-black">
          <video ref={videoRef} className="h-full w-full object-cover" muted playsInline />
          <canvas ref={canvasRef} className="hidden" />
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {!streamOn ? (
            <Button onClick={start} variant="gradient"><Camera className="h-4 w-4" /> Start camera</Button>
          ) : (
            <>
              <Button onClick={capture}><ScanLine className="h-4 w-4" /> Capture page</Button>
              <Button variant="outline" onClick={stop}>Stop</Button>
            </>
          )}
        </div>
      </div>

      {shots.length > 0 && (
        <div className="rounded-2xl border border-border bg-card p-5">
          <div className="mb-3 text-sm font-semibold">{shots.length} captured pages</div>
          <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
            {shots.map((s, i) => (
              <div key={i} className="overflow-hidden rounded-lg border border-border">
                <img src={s} className="aspect-[3/4] w-full object-cover" alt={`Page ${i + 1}`} />
              </div>
            ))}
          </div>
        </div>
      )}

      <Button onClick={exportPdf} disabled={busy || !shots.length} variant="gradient" size="lg" className="w-full">
        {busy ? <><Loader2 className="h-4 w-4 animate-spin" /> Exporting…</> : <>Export PDF ({shots.length})</>}
      </Button>
    </div>
  );
}
