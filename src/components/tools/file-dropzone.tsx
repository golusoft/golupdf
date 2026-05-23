"use client";

import * as React from "react";
import { useDropzone, type Accept } from "react-dropzone";
import { Upload, FileText, X } from "lucide-react";
import { cn, formatBytes } from "@/lib/utils";

interface Props {
  accept?: Accept;
  multiple?: boolean;
  maxFiles?: number;
  files: File[];
  onFiles: (files: File[]) => void;
  hint?: string;
  className?: string;
}

export function FileDropzone({
  accept = { "application/pdf": [".pdf"] },
  multiple = false,
  maxFiles,
  files,
  onFiles,
  hint = "Drop PDFs here or click to upload",
  className,
}: Props) {
  const onDrop = React.useCallback(
    (accepted: File[]) => {
      if (multiple) {
        const next = [...files, ...accepted];
        onFiles(maxFiles ? next.slice(0, maxFiles) : next);
      } else {
        onFiles(accepted.slice(0, 1));
      }
    },
    [files, multiple, maxFiles, onFiles]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept,
    multiple,
    maxFiles,
    onDrop,
  });

  const remove = (idx: number) => onFiles(files.filter((_, i) => i !== idx));

  return (
    <div className={cn("space-y-3", className)}>
      <div
        {...getRootProps()}
        className={cn(
          "group relative cursor-pointer rounded-3xl border-2 border-dashed p-10 text-center transition-all",
          isDragActive
            ? "border-primary bg-primary/5"
            : "border-border bg-secondary/40 hover:border-primary/50 hover:bg-secondary/60"
        )}
      >
        <input {...getInputProps()} />
        <div className="mx-auto mb-3 grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-indigo-500 to-fuchsia-500 text-white shadow-lg shadow-indigo-500/20">
          <Upload className="h-6 w-6" />
        </div>
        <p className="text-base font-semibold">{isDragActive ? "Drop your files…" : hint}</p>
        <p className="mt-1 text-xs text-muted-foreground">
          {multiple ? "Drop multiple files" : "Drop one file"} · Files never leave your browser
        </p>
      </div>
      {files.length > 0 && (
        <ul className="space-y-1.5">
          {files.map((f, i) => (
            <li
              key={`${f.name}-${i}`}
              className="flex items-center justify-between gap-3 rounded-xl border border-border bg-card px-4 py-2.5 text-sm"
            >
              <div className="flex min-w-0 items-center gap-3">
                <FileText className="h-4 w-4 shrink-0 text-primary" />
                <span className="truncate font-medium">{f.name}</span>
                <span className="shrink-0 text-xs text-muted-foreground">{formatBytes(f.size)}</span>
              </div>
              <button
                onClick={() => remove(i)}
                className="rounded-md p-1 text-muted-foreground hover:bg-secondary hover:text-foreground"
                aria-label="Remove file"
              >
                <X className="h-4 w-4" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
