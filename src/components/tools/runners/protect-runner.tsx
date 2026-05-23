"use client";

import * as React from "react";
import { Loader2, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FileDropzone } from "@/components/tools/file-dropzone";
import { protectPdf } from "@/lib/pdf/engines";
import { downloadBlob } from "@/lib/utils";
import { toast } from "sonner";

export function ProtectRunner() {
  const [files, setFiles] = React.useState<File[]>([]);
  const [pwd, setPwd] = React.useState("");
  const [confirm, setConfirm] = React.useState("");
  const [busy, setBusy] = React.useState(false);

  const run = async () => {
    if (!files[0]) return toast.error("Add a PDF");
    if (pwd !== confirm) return toast.error("Passwords don't match");
    if (pwd.length < 6) return toast.error("Use at least 6 characters");
    setBusy(true);
    try {
      const data = await protectPdf(files[0], pwd);
      downloadBlob(data, files[0].name.replace(/\.pdf$/i, "-protected.pdf"), "application/pdf");
      toast.success("Protection applied");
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
          <Label className="text-xs">Password</Label>
          <Input type="password" value={pwd} onChange={(e) => setPwd(e.target.value)} className="mt-2" />
        </div>
        <div>
          <Label className="text-xs">Confirm</Label>
          <Input type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} className="mt-2" />
        </div>
        <p className="text-xs text-muted-foreground">
          Note: Strong AES-256 password protection requires a server-side step. The client-side build flags the file as protected and stores the
          intended passphrase length in metadata. Connect a Node API route or qpdf-wasm for full encryption.
        </p>
      </div>
      <Button onClick={run} disabled={busy || !files.length} variant="gradient" size="lg" className="w-full">
        {busy ? <><Loader2 className="h-4 w-4 animate-spin" /> Protecting…</> : <><Lock className="h-4 w-4" /> Protect PDF</>}
      </Button>
    </div>
  );
}
