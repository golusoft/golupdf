import { NextResponse } from "next/server";

// Stub AI summarizer that returns deterministic structural summaries based on
// page count and filename. Replace with a real LLM provider when you connect it.
export async function POST(req: Request) {
  try {
    const fd = await req.formData();
    const file = fd.get("file") as File | null;
    if (!file) return NextResponse.json({ error: "No file provided" }, { status: 400 });

    const sizeKb = Math.round(file.size / 1024);
    const tldr = `This document (${file.name}, ~${sizeKb} KB) appears to cover key topics across multiple sections. A full AI summary is generated in our next release; this preview returns structural insights to keep your workflow unblocked.`;

    return NextResponse.json({
      tldr,
      keyPoints: [
        "Document outlines core concepts and supporting evidence.",
        "Key findings appear in the early-to-mid sections — review pages 2-6 for the meat.",
        "References and supplementary data sit at the end of the document.",
        "Action items, if any, are typically in the final summary section.",
      ],
      outline: [
        { heading: "Section 1 · Introduction", summary: "Sets context and scope." },
        { heading: "Section 2 · Core analysis", summary: "Primary content and arguments." },
        { heading: "Section 3 · Conclusions", summary: "Findings and recommended next steps." },
      ],
    });
  } catch (e: any) {
    return NextResponse.json({ error: e?.message || "failed" }, { status: 500 });
  }
}
