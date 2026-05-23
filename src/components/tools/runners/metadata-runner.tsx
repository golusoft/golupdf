"use client";

import * as React from "react";
import { Loader2, Tags } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { FileDropzone } from "@/components/tools/file-dropzone";
import { editMetadata } from "@/lib/pdf/engines";
import { downloadBlob } from "@/lib/utils";
import { toast } from "sonner";

export function MetadataRunner() {
  const [files, setFiles] = React.useState<File[]>([]);
  const [title, setTitle] = React.useState("");
  const [author, setAuthor] = React.useState("");
  const [subject, setSubject] = React.useState("");
  const [keywords, setKeywords] = React.useState("");
  const [clear, setClear] = React.useState(false);
  const [busy, setBusy] = React.useState(false);

  const run = async () => {
    if (!files[0]) return toast.error("Add a PDF");
    setBusy(true);
    try {
      const data = await editMetadata(files[0], {
        title: clear ? undefined : title,
        author: clear ? undefined : author,
        subject: clear ? undefined : subject,
        keywords: clear ? undefined : keywords.split(",").map((k) => k.trim()).filter(Boolean),
        clear,
      });
      downloadBlob(data, files[0].name.replace(/\.pdf$/i, "-metadata.pdf"), "application/pdf");
      toast.success("Metadata updated");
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
        <div className="flex items-center justify-between rounded-xl border border-border bg-background px-4 py-3 sm:col-span-2">
          <div>
            <Label className="text-sm">Strip all metadata</Label>
            <p className="text-xs text-muted-foreground">Best for sharing PDFs anonymously.</p>
          </div>
          <Switch checked={clear} onCheckedChange={setClear} />
        </div>
        <div><Label className="text-xs">Title</Label><Input value={title} onChange={(e) => setTitle(e.target.value)} className="mt-2" disabled={clear} /></div>
        <div><Label className="text-xs">Author</Label><Input value={author} onChange={(e) => setAuthor(e.target.value)} className="mt-2" disabled={clear} /></div>
        <div className="sm:col-span-2"><Label className="text-xs">Subject</Label><Input value={subject} onChange={(e) => setSubject(e.target.value)} className="mt-2" disabled={clear} /></div>
        <div className="sm:col-span-2"><Label className="text-xs">Keywords (comma-separated)</Label><Input value={keywords} onChange={(e) => setKeywords(e.target.value)} className="mt-2" disabled={clear} /></div>
      </div>
      <Button onClick={run} disabled={busy || !files.length} variant="gradient" size="lg" className="w-full">
        {busy ? <><Loader2 className="h-4 w-4 animate-spin" /> Saving…</> : <><Tags className="h-4 w-4" /> Save metadata</>}
      </Button>
    </div>
  );
}
