"use client";

import * as React from "react";
import { Loader2, PenTool, Eraser, Type, Upload as UploadIcon, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FileDropzone } from "@/components/tools/file-dropzone";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { downloadBlob } from "@/lib/utils";
import { toast } from "sonner";

function SignaturePad({ onChange }: { onChange: (dataUrl: string | null) => void }) {
  const ref = React.useRef<HTMLCanvasElement>(null);
  const drawing = React.useRef(false);

  React.useEffect(() => {
    const c = ref.current!;
    const ctx = c.getContext("2d")!;
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, c.width, c.height);
    ctx.lineWidth = 2.5;
    ctx.lineCap = "round";
    ctx.strokeStyle = "#111827";
  }, []);

  const pos = (e: React.MouseEvent | React.TouchEvent) => {
    const c = ref.current!;
    const r = c.getBoundingClientRect();
    const x = "touches" in e ? e.touches[0].clientX - r.left : (e as React.MouseEvent).clientX - r.left;
    const y = "touches" in e ? e.touches[0].clientY - r.top : (e as React.MouseEvent).clientY - r.top;
    return { x: x * (c.width / r.width), y: y * (c.height / r.height) };
  };

  const start = (e: any) => {
    drawing.current = true;
    const c = ref.current!;
    const ctx = c.getContext("2d")!;
    const p = pos(e);
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
  };
  const draw = (e: any) => {
    if (!drawing.current) return;
    const c = ref.current!;
    const ctx = c.getContext("2d")!;
    const p = pos(e);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
    onChange(c.toDataURL("image/png"));
  };
  const end = () => (drawing.current = false);
  const clear = () => {
    const c = ref.current!;
    const ctx = c.getContext("2d")!;
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, c.width, c.height);
    onChange(null);
  };

  return (
    <div className="space-y-2">
      <canvas
        ref={ref}
        width={600}
        height={200}
        className="w-full cursor-crosshair rounded-xl border border-border bg-white"
        onMouseDown={start}
        onMouseMove={draw}
        onMouseUp={end}
        onMouseLeave={end}
        onTouchStart={start}
        onTouchMove={draw}
        onTouchEnd={end}
      />
      <Button size="sm" variant="outline" onClick={clear}><Eraser className="h-4 w-4" /> Clear</Button>
    </div>
  );
}

export function SignerRunner() {
  const [files, setFiles] = React.useState<File[]>([]);
  const [tab, setTab] = React.useState<"draw" | "type" | "upload">("draw");
  const [drawnUrl, setDrawnUrl] = React.useState<string | null>(null);
  const [typed, setTyped] = React.useState("Your Name");
  const [uploadedUrl, setUploadedUrl] = React.useState<string | null>(null);
  const [page, setPage] = React.useState(1);
  const [busy, setBusy] = React.useState(false);

  const onUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => setUploadedUrl(reader.result as string);
    reader.readAsDataURL(f);
  };

  const run = async () => {
    if (!files[0]) return toast.error("Add a PDF");
    setBusy(true);
    try {
      const doc = await PDFDocument.load(await files[0].arrayBuffer(), { ignoreEncryption: true });
      const total = doc.getPageCount();
      const pageIdx = Math.max(1, Math.min(page, total)) - 1;
      const pdfPage = doc.getPage(pageIdx);
      const { width, height } = pdfPage.getSize();
      if (tab === "type") {
        const font = await doc.embedFont(StandardFonts.HelveticaOblique);
        const fontSize = 28;
        pdfPage.drawText(typed, {
          x: width - 260,
          y: 80,
          size: fontSize,
          font,
          color: rgb(0.05, 0.1, 0.5),
        });
      } else {
        const dataUrl = tab === "draw" ? drawnUrl : uploadedUrl;
        if (!dataUrl) throw new Error("Add a signature first");
        const png = await doc.embedPng(dataUrl);
        const drawW = 220;
        const drawH = (drawW / png.width) * png.height;
        pdfPage.drawImage(png, { x: width - drawW - 40, y: 60, width: drawW, height: drawH });
      }
      const out = await doc.save();
      downloadBlob(out, files[0].name.replace(/\.pdf$/i, "-signed.pdf"), "application/pdf");
      toast.success("Signed!");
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
        <Tabs value={tab} onValueChange={(v) => setTab(v as any)}>
          <TabsList>
            <TabsTrigger value="draw"><PenTool className="h-3.5 w-3.5" /> Draw</TabsTrigger>
            <TabsTrigger value="type"><Type className="h-3.5 w-3.5" /> Type</TabsTrigger>
            <TabsTrigger value="upload"><UploadIcon className="h-3.5 w-3.5" /> Upload</TabsTrigger>
          </TabsList>
          <TabsContent value="draw"><SignaturePad onChange={setDrawnUrl} /></TabsContent>
          <TabsContent value="type">
            <Label className="text-xs">Your name</Label>
            <Input value={typed} onChange={(e) => setTyped(e.target.value)} className="mt-2 font-serif italic" />
            <div className="mt-3 rounded-xl border border-border bg-white p-6 text-2xl font-serif italic text-indigo-900">{typed}</div>
          </TabsContent>
          <TabsContent value="upload">
            <input type="file" accept="image/*" onChange={onUpload} className="text-sm" />
            {uploadedUrl && <img src={uploadedUrl} className="mt-3 max-h-32 rounded-lg border border-border" alt="signature preview" />}
          </TabsContent>
        </Tabs>
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          <div>
            <Label className="text-xs">Place on page</Label>
            <Input type="number" min={1} value={page} onChange={(e) => setPage(parseInt(e.target.value) || 1)} className="mt-2" />
          </div>
        </div>
      </div>
      <Button onClick={run} disabled={busy || !files.length} variant="gradient" size="lg" className="w-full">
        {busy ? <><Loader2 className="h-4 w-4 animate-spin" /> Signing…</> : <><Download className="h-4 w-4" /> Sign & download</>}
      </Button>
    </div>
  );
}
