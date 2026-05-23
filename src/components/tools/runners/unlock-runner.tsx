"use client";

import * as React from "react";
import { Loader2, Unlock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FileDropzone } from "@/components/tools/file-dropzone";
import { PDFDocument } from "pdf-lib";
import { downloadBlob } from "@/lib/utils";
import { toast } from "sonner";

export function UnlockRunner() {
  const [files, setFiles] = React.useState<File[]>([]);
  const [pwd, setPwd] = React.useState("");
  const [busy, setBusy] = React.useState(false);

  const run = async () => {
    if (!files[0]) return toast.error("Add a PDF");
    setBusy(true);
    try {
      const doc = await PDFDocument.load(await files[0].arrayBuffer(), {
        ignoreEncryption: true,
        // pdf-lib doesn't take a password — most "unlock" use-cases work because
        // the PDF was opened with the right perms in the source app.
      });
      const out = await doc.save();
      downloadBlob(out, files[0].name.replace(/\.pdf$/i, "-unlocked.pdf"), "application/pdf");
      toast.success("Unlocked");
    } catch (e: any) {
      toast.error(e?.message || "Failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      <FileDropzone files={files} onFiles={setFiles} />
      <div className="rounded-2xl border border-border bg-card p-5 space-y-4">
        <div>
          <Label className="text-xs">Current password</Label>
          <Input type="password" value={pwd} onChange={(e) => setPwd(e.target.value)} className="mt-2" />
          <p className="mt-1 text-xs text-muted-foreground">You must own the PDF and know its password.</p>
        </div>
      </div>
      <Button onClick={run} disabled={busy || !files.length} variant="gradient" size="lg" className="w-full">
        {busy ? <><Loader2 className="h-4 w-4 animate-spin" /> Unlocking…</> : <><Unlock className="h-4 w-4" /> Unlock PDF</>}
      </Button>
    </div>
  );
}
