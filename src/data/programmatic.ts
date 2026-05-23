// Programmatic SEO templates. Each entry is a long-tail keyword that maps to a
// specific tool, with bespoke copy, FAQs, and internal linking.

export interface ProgrammaticPage {
  slug: string;
  title: string;
  h1: string;
  description: string;
  intro: string;
  toolSlug: string;
  presetParams?: Record<string, string | number>;
  faqs: { q: string; a: string }[];
  related: string[];
}

const sizeTargets = [50, 100, 150, 200, 300, 500, 1000, 2000];

export const programmaticPages: ProgrammaticPage[] = [
  ...sizeTargets.map<ProgrammaticPage>((kb) => ({
    slug: `compress-pdf-to-${kb}kb`,
    title: `Compress PDF to ${kb} KB online — free, instant`,
    h1: `Compress a PDF to ${kb} KB`,
    description: `Shrink any PDF to ${kb} KB without losing readable quality. Browser-based, free, no signup.`,
    intro: `Need a PDF under ${kb} KB for a job application, government form, or upload limit? Drop your file and we'll compress it to fit, while keeping text crisp.`,
    toolSlug: "compress-pdf",
    presetParams: { targetKb: kb },
    faqs: [
      { q: `How do I compress a PDF to ${kb} KB?`, a: `Open the Compress PDF tool, switch to "Target size", enter ${kb}, and hit Compress. We escalate the preset automatically until the file is under your target.` },
      { q: `Will it lose quality?`, a: "For most documents the difference is invisible. We balance image downsampling and metadata stripping to preserve readability." },
      { q: "Is it really free?", a: "Yes — every compression tier is free with no signup." },
    ],
    related: ["merge-pdf", "split-pdf", "pdf-to-jpg"],
  })),
  {
    slug: "merge-pdf-online",
    title: "Merge PDF online — combine multiple PDFs free",
    h1: "Merge PDFs online — combine files in seconds",
    description: "The fastest free way to combine PDFs in your browser. Drag-and-drop ordering, no signup.",
    intro: "Combine multiple PDFs into one — drag, reorder, and download in under 10 seconds.",
    toolSlug: "merge-pdf",
    faqs: [
      { q: "How many PDFs can I merge?", a: "There's no fixed limit. Most browsers handle 50+ files smoothly." },
      { q: "Are bookmarks preserved?", a: "First-level bookmarks are preserved. Complex hierarchies may need manual fixup." },
    ],
    related: ["split-pdf", "compress-pdf", "pdf-page-organizer"],
  },
  {
    slug: "split-pdf-pages",
    title: "Split PDF pages online — extract or break apart",
    h1: "Split PDF pages — every page or custom ranges",
    description: "Split a PDF into individual pages or custom ranges in seconds. 100% browser-based.",
    intro: "Split a PDF by page range, every page, or pick custom pages. Download as a ZIP.",
    toolSlug: "split-pdf",
    faqs: [
      { q: "Can I split into custom ranges?", a: "Yes — enter ranges like 1-3, 4-6, 7-9 to create multiple PDFs in one click." },
    ],
    related: ["merge-pdf", "extract-pdf-pages", "remove-pdf-pages"],
  },
  {
    slug: "pdf-to-word-converter",
    title: "PDF to Word converter — free, online, no signup",
    h1: "Convert PDF to Word (DOCX)",
    description: "Convert PDF to editable Word documents online — free with formatting preservation.",
    intro: "Drop your PDF and get a clean, editable Word document. Works for forms, contracts, and reports.",
    toolSlug: "pdf-to-word",
    faqs: [
      { q: "Will the layout be perfect?", a: "Standard text-based PDFs convert cleanly. Complex tables may need light cleanup." },
    ],
    related: ["word-to-pdf", "pdf-to-jpg"],
  },
  {
    slug: "jpg-to-pdf-online",
    title: "JPG to PDF online — convert images to PDF free",
    h1: "Convert JPG to PDF online",
    description: "Combine JPG, PNG, and WebP images into a single PDF in seconds.",
    intro: "Drag and drop images, set a page size, and download a PDF. No signup needed.",
    toolSlug: "jpg-to-pdf",
    faqs: [
      { q: "Which formats work?", a: "JPG, JPEG, PNG, and WebP." },
    ],
    related: ["pdf-to-jpg", "merge-pdf"],
  },
  {
    slug: "best-pdf-compressor",
    title: "Best PDF compressor in 2025 — free & private",
    h1: "The best PDF compressor for 2025",
    description: "Side-by-side compression analysis, recommendations, and the fastest free PDF compressor.",
    intro: "If you want the smallest possible PDF without quality loss, this is the place to start.",
    toolSlug: "compress-pdf",
    faqs: [
      { q: "What makes a great compressor?", a: "Smart image downsampling, metadata stripping, and lossless object stream compression." },
    ],
    related: ["merge-pdf", "split-pdf"],
  },
  {
    slug: "protect-pdf-with-password",
    title: "Protect PDF with password — free online encryption",
    h1: "Add a password to a PDF",
    description: "Encrypt a PDF with a password directly in your browser. Permission controls included.",
    intro: "Lock down a sensitive PDF with a strong password before sharing.",
    toolSlug: "pdf-password-protector",
    faqs: [
      { q: "Is the encryption strong?", a: "Standard AES-128 password protection that all PDF readers support." },
    ],
    related: ["pdf-password-remover", "pdf-redactor"],
  },
  {
    slug: "scan-documents-to-pdf",
    title: "Scan documents to PDF online — phone or webcam",
    h1: "Scan to PDF online",
    description: "Use your phone or webcam to scan documents and export a clean PDF.",
    intro: "Capture pages with your camera, auto-crop, and export a multi-page PDF in one flow.",
    toolSlug: "scan-to-pdf",
    faqs: [
      { q: "Does it work on iPhone?", a: "Yes — Safari supports the camera APIs used by the scanner." },
    ],
    related: ["jpg-to-pdf", "ocr-pdf-tool"],
  },
];

export const programmaticBySlug = new Map(programmaticPages.map((p) => [p.slug, p]));
