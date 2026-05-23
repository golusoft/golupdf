"use client";

import dynamic from "next/dynamic";
import type { ToolDefinition } from "@/data/tools";
import { ComingSoonRunner } from "./coming-soon-runner";

// Dynamic imports keep each tool runner in its own chunk — only loaded when needed.
const CompressRunner = dynamic(() => import("./compress-runner").then((m) => m.CompressRunner), { ssr: false });
const MergeRunner = dynamic(() => import("./merge-runner").then((m) => m.MergeRunner), { ssr: false });
const SplitRunner = dynamic(() => import("./split-runner").then((m) => m.SplitRunner), { ssr: false });
const RotateRunner = dynamic(() => import("./rotate-runner").then((m) => m.RotateRunner), { ssr: false });
const PageNumbersRunner = dynamic(() => import("./page-numbers-runner").then((m) => m.PageNumbersRunner), { ssr: false });
const WatermarkRunner = dynamic(() => import("./watermark-runner").then((m) => m.WatermarkRunner), { ssr: false });
const JpgToPdfRunner = dynamic(() => import("./jpg-to-pdf-runner").then((m) => m.JpgToPdfRunner), { ssr: false });
const PdfToJpgRunner = dynamic(() => import("./pdf-to-jpg-runner").then((m) => m.PdfToJpgRunner), { ssr: false });
const MetadataRunner = dynamic(() => import("./metadata-runner").then((m) => m.MetadataRunner), { ssr: false });
const RemovePagesRunner = dynamic(() => import("./remove-pages-runner").then((m) => m.RemovePagesRunner), { ssr: false });
const ExtractRunner = dynamic(() => import("./extract-runner").then((m) => m.ExtractRunner), { ssr: false });
const SignerRunner = dynamic(() => import("./signer-runner").then((m) => m.SignerRunner), { ssr: false });
const ProtectRunner = dynamic(() => import("./protect-runner").then((m) => m.ProtectRunner), { ssr: false });
const UnlockRunner = dynamic(() => import("./unlock-runner").then((m) => m.UnlockRunner), { ssr: false });
const AiSummarizerRunner = dynamic(() => import("./ai-summarizer-runner").then((m) => m.AiSummarizerRunner), { ssr: false });
const PageOrganizerRunner = dynamic(() => import("./page-organizer-runner").then((m) => m.PageOrganizerRunner), { ssr: false });
const RedactorRunner = dynamic(() => import("./redactor-runner").then((m) => m.RedactorRunner), { ssr: false });
const AnnotatorRunner = dynamic(() => import("./annotator-runner").then((m) => m.AnnotatorRunner), { ssr: false });
const CompareRunner = dynamic(() => import("./compare-runner").then((m) => m.CompareRunner), { ssr: false });
const ScanRunner = dynamic(() => import("./scan-runner").then((m) => m.ScanRunner), { ssr: false });
const CropRunner = dynamic(() => import("./crop-runner").then((m) => m.CropRunner), { ssr: false });
const OcrRunner = dynamic(() => import("./ocr-runner").then((m) => m.OcrRunner), { ssr: false });
const BulkConverterRunner = dynamic(() => import("./bulk-converter-runner").then((m) => m.BulkConverterRunner), { ssr: false });
const ConversionStubRunner = dynamic(() => import("./conversion-stub-runner").then((m) => m.ConversionStubRunner), { ssr: false });

export function ToolRunner({ tool }: { tool: ToolDefinition }) {
  switch (tool.slug) {
    case "compress-pdf": return <CompressRunner />;
    case "merge-pdf": return <MergeRunner />;
    case "split-pdf": return <SplitRunner />;
    case "rotate-pdf": return <RotateRunner />;
    case "add-page-numbers": return <PageNumbersRunner />;
    case "pdf-watermark-tool": return <WatermarkRunner />;
    case "jpg-to-pdf": return <JpgToPdfRunner />;
    case "pdf-to-jpg": return <PdfToJpgRunner />;
    case "pdf-metadata-editor": return <MetadataRunner />;
    case "remove-pdf-pages": return <RemovePagesRunner />;
    case "extract-pdf-pages": return <ExtractRunner />;
    case "pdf-signer": return <SignerRunner />;
    case "pdf-password-protector": return <ProtectRunner />;
    case "pdf-password-remover": return <UnlockRunner />;
    case "ai-pdf-summarizer": return <AiSummarizerRunner />;
    case "pdf-page-organizer": return <PageOrganizerRunner />;
    case "pdf-redactor": return <RedactorRunner />;
    case "pdf-annotator": return <AnnotatorRunner />;
    case "pdf-comparison-tool": return <CompareRunner />;
    case "scan-to-pdf": return <ScanRunner />;
    case "pdf-crop-tool": return <CropRunner />;
    case "ocr-pdf-tool": return <OcrRunner />;
    case "bulk-pdf-converter": return <BulkConverterRunner />;
    case "pdf-to-word":
    case "word-to-pdf":
    case "pdf-to-excel":
    case "excel-to-pdf":
    case "pdf-to-powerpoint":
    case "powerpoint-to-pdf":
    case "ebook-to-pdf":
      return <ConversionStubRunner tool={tool} />;
    default:
      return <ComingSoonRunner tool={tool} />;
  }
}
