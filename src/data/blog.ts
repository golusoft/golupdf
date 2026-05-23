export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  tags: string[];
  author: { name: string; role: string };
  publishedAt: string;
  readingTime: number;
  gradient: string;
  content: string; // markdown-style sections
  faqs?: { q: string; a: string }[];
}

export const posts: BlogPost[] = [
  {
    slug: "how-to-compress-pdf-without-losing-quality",
    title: "How to compress a PDF without losing quality (2025 guide)",
    excerpt:
      "A practical guide to shrinking PDFs by up to 90% while preserving text, images, and metadata.",
    category: "Tutorials",
    tags: ["compress", "pdf", "tutorial"],
    author: { name: "Golu Kumar", role: "Founder · GoluPDF" },
    publishedAt: "2025-01-12",
    readingTime: 7,
    gradient: "from-emerald-500 to-teal-500",
    content: `## Why PDFs get bloated\nLarge PDFs are usually the result of high-resolution images and embedded fonts. The good news: most of that overhead is invisible to readers, so you can strip it out without anyone noticing.\n\n## The 3 levels of compression\n- **Light** — perfect for archives and printable docs.\n- **Balanced** — best general-purpose preset, ideal for email.\n- **Extreme** — for the smallest possible file when sharing online.\n\n## Step-by-step\n1. Open the [Compress PDF tool](/tools/compress-pdf).\n2. Drop your file in the upload area.\n3. Pick **Balanced** — for most users that's the sweet spot.\n4. Hit **Compress** and download.\n\n## Pro tips\n- Run **Extreme** on scans before emailing.\n- Use **Target Size (KB)** to hit upload caps exactly.\n- Pair with **PDF Page Organizer** to remove blank pages first.`,
    faqs: [
      { q: "Will compression hurt OCR'd text?", a: "No — text layers are preserved." },
      { q: "Can I compress 100 PDFs at once?", a: "Yes — drop them all in and download a ZIP." },
    ],
  },
  {
    slug: "merge-pdf-online-best-practices",
    title: "Merge PDF online: best practices for clean documents",
    excerpt: "Combine PDFs the right way — preserve bookmarks, fix orientations, and avoid common pitfalls.",
    category: "Tutorials",
    tags: ["merge", "pdf"],
    author: { name: "Golu Kumar", role: "Founder · GoluPDF" },
    publishedAt: "2025-01-08",
    readingTime: 5,
    gradient: "from-violet-500 to-fuchsia-500",
    content: `## Order matters\nReorder files in the upload area before merging — drag the cards into the right sequence.\n\n## Preserving bookmarks\nMost merge tools strip bookmarks. GoluPDF preserves first-level bookmarks where possible. For complex hierarchies, re-add them after merging.\n\n## Don't forget orientation\nIf one of your PDFs is sideways, run [Rotate PDF](/tools/rotate-pdf) first — it'll save you from re-merging later.`,
  },
  {
    slug: "split-pdf-into-pages-fast",
    title: "Split a PDF into individual pages in 30 seconds",
    excerpt: "The fastest way to break a large PDF apart — for reports, scans, or sharing only the relevant pages.",
    category: "Tutorials",
    tags: ["split", "pdf"],
    author: { name: "Golu Kumar", role: "Founder · GoluPDF" },
    publishedAt: "2025-01-04",
    readingTime: 4,
    gradient: "from-sky-500 to-blue-600",
    content: `Splitting PDFs is one of the most common workflows. Use the [Split PDF tool](/tools/split-pdf) and pick \\"every page\\" to break a 200-page report into 200 individual files in seconds.`,
  },
  {
    slug: "convert-pdf-to-word-without-formatting-loss",
    title: "Convert PDF to Word without formatting loss",
    excerpt: "Tips, tricks, and the right settings for clean PDF→DOCX conversion.",
    category: "Conversion",
    tags: ["convert", "word", "pdf"],
    author: { name: "Golu Kumar", role: "Founder · GoluPDF" },
    publishedAt: "2024-12-28",
    readingTime: 6,
    gradient: "from-sky-500 to-blue-600",
    content: `Stop fighting your PDFs. Use the [PDF to Word](/tools/pdf-to-word) tool and follow these three rules to get clean output every time.`,
  },
  {
    slug: "ai-summarize-pdf-research-papers",
    title: "Summarize research papers with AI — without uploading them",
    excerpt: "How to use the AI PDF Summarizer for academic and technical reading.",
    category: "AI",
    tags: ["ai", "summarize"],
    author: { name: "Golu Kumar", role: "Founder · GoluPDF" },
    publishedAt: "2024-12-20",
    readingTime: 8,
    gradient: "from-cyan-500 to-blue-500",
    content: `The [AI PDF Summarizer](/tools/ai-pdf-summarizer) extracts key points and a TL;DR summary while keeping your file local.`,
  },
  {
    slug: "pdf-vs-docx-when-to-use-which",
    title: "PDF vs DOCX — when to use which (2025)",
    excerpt: "A clear-headed comparison of PDF and DOCX with use-case recommendations.",
    category: "Comparisons",
    tags: ["pdf", "docx"],
    author: { name: "Golu Kumar", role: "Founder · GoluPDF" },
    publishedAt: "2024-12-12",
    readingTime: 9,
    gradient: "from-amber-500 to-orange-500",
    content: `Both formats have their place. Use this matrix to decide.`,
  },
];

export const postBySlug = new Map(posts.map((p) => [p.slug, p]));

export const blogCategories = Array.from(new Set(posts.map((p) => p.category)));
