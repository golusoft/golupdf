"use client";

import * as React from "react";
import { Loader2, FileType } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FileDropzone } from "@/components/tools/file-dropzone";
import type { ToolDefinition } from "@/data/tools";
import { toast } from "sonner";

// Office format conversions (PDF↔DOCX/XLSX/PPTX/EPUB) need a server-side
// converter (LibreOffice headless / Pandoc / paid API). The UI is fully wired —
// the API route /api/convert is the integration point.
export function ConversionStubRunner({ tool }: { tool: ToolDefinition }) {
  const [files, setFiles] = React.useState<File[]>([]);
  const [busy, setBusy] = React.useState(false);

  const run = async () => {
    if (!files[0]) return toast.error("Add a file");
    setBusy(true);
    try {
      const fd = new FormData();
      fd.append("file", files[0]);
      fd.append("tool", tool.slug);
      const res = await fetch("/api/convert", { method: "POST", body: fd });
      if (!res.ok) {
        const json = await res.json().catch(() => ({}));
        throw new Error(json?.error || "Conversion service is not configured yet");
      }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${files[0].name.replace(/\.[^.]+$/, "")}-converted`;
      a.click();
      toast.success("Converted!");
    } catch (e: any) {
      toast.error(e?.message || "Conversion failed");
    } finally {
      setBusy(false);
    }
  };

  const isPdfInput = ["pdf-to-word", "pdf-to-excel", "pdf-to-powerpoint"].includes(tool.slug);
  const accept = isPdfInput
    ? { "application/pdf": [".pdf"] }
    : tool.slug === "word-to-pdf"
    ? { "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [".docx", ".doc"] }
    : tool.slug === "excel-to-pdf"
    ? { "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": [".xlsx", ".xls", ".csv"] }
    : tool.slug === "powerpoint-to-pdf"
    ? { "application/vnd.openxmlformats-officedocument.presentationml.presentation": [".pptx", ".ppt"] }
    : tool.slug === "ebook-to-pdf"
    ? { "application/epub+zip": [".epub"], "application/x-mobipocket-ebook": [".mobi"] }
    : { "application/pdf": [".pdf"] };

  return (
    <div className="space-y-6">
      <FileDropzone files={files} onFiles={setFiles} accept={accept} />
      <Button onClick={run} disabled={busy || !files.length} variant="gradient" size="lg" className="w-full">
        {busy ? <><Loader2 className="h-4 w-4 animate-spin" /> Converting…</> : <><FileType className="h-4 w-4" /> Convert</>}
      </Button>
      <p className="text-xs text-muted-foreground">
        This conversion runs on the server via LibreOffice/Pandoc when the <code className="rounded bg-secondary px-1">CONVERT_API_URL</code> environment variable is set.
        On Vercel, point it to a serverless function or external worker.
      </p>
    </div>
  );
}
