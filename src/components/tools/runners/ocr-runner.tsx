"use client";

import * as React from "react";
import { Loader2, ScanText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FileDropzone } from "@/components/tools/file-dropzone";
import { toast } from "sonner";

export function OcrRunner() {
  const [files, setFiles] = React.useState<File[]>([]);
  const [lang, setLang] = React.useState("eng");
  const [busy, setBusy] = React.useState(false);
  const [text, setText] = React.useState<string | null>(null);

  const run = async () => {
    if (!files[0]) return toast.error("Add a PDF");
    setBusy(true);
    try {
      const fd = new FormData();
      fd.append("file", files[0]);
      fd.append("lang", lang);
      const res = await fetch("/api/ocr", { method: "POST", body: fd });
      const json = await res.json();
      if (!res.ok) throw new Error(json?.error || "Failed");
      setText(json.text);
      toast.success("OCR complete");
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
          <Label className="text-xs">Language</Label>
          <Select value={lang} onValueChange={setLang}>
            <SelectTrigger className="mt-2"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="eng">English</SelectItem>
              <SelectItem value="spa">Spanish</SelectItem>
              <SelectItem value="fra">French</SelectItem>
              <SelectItem value="deu">German</SelectItem>
              <SelectItem value="hin">Hindi</SelectItem>
              <SelectItem value="chi_sim">Chinese (simplified)</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      <Button onClick={run} disabled={busy || !files.length} variant="gradient" size="lg" className="w-full">
        {busy ? <><Loader2 className="h-4 w-4 animate-spin" /> Reading…</> : <><ScanText className="h-4 w-4" /> Run OCR</>}
      </Button>
      {text && (
        <div className="rounded-2xl border border-border bg-card p-5">
          <div className="mb-2 text-sm font-semibold">Recognized text</div>
          <pre className="max-h-96 overflow-auto whitespace-pre-wrap text-sm text-muted-foreground">{text}</pre>
        </div>
      )}
      <p className="text-xs text-muted-foreground">
        Powered by a Tesseract worker on the server. The first call may take a few seconds while language data downloads.
      </p>
    </div>
  );
}
