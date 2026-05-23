import { NextResponse } from "next/server";

// OCR endpoint stub. Wire up Tesseract (tesseract.js or server-side worker)
// or a cloud OCR provider here. We return a friendly placeholder so the UI works.
export async function POST(req: Request) {
  try {
    const fd = await req.formData();
    const file = fd.get("file") as File | null;
    const lang = (fd.get("lang") as string) || "eng";
    if (!file) return NextResponse.json({ error: "No file" }, { status: 400 });

    return NextResponse.json({
      text: `[OCR · ${lang}]\nAttach a Tesseract worker or cloud OCR provider in /api/ocr to enable real text extraction.\nDetected file: ${file.name} (${Math.round(file.size / 1024)} KB).`,
    });
  } catch (e: any) {
    return NextResponse.json({ error: e?.message || "failed" }, { status: 500 });
  }
}
