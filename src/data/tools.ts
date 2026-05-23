import type { LucideIcon } from "lucide-react";
import {
  Archive,
  Combine,
  Scissors,
  FileImage,
  Image as ImageIcon,
  LayoutGrid,
  Trash2,
  RotateCw,
  FileOutput,
  Hash,
  Lock,
  Unlock,
  Droplets,
  PenTool,
  FileText,
  FileType,
  FileSpreadsheet,
  Table,
  Presentation,
  FilePlus2,
  ScanText,
  ScanLine,
  Crop,
  EyeOff,
  Highlighter,
  Tags,
  Boxes,
  BookOpen,
  GitCompareArrows,
  Sparkles,
} from "lucide-react";

export type ToolCategory =
  | "optimize"
  | "organize"
  | "convert"
  | "edit"
  | "secure"
  | "ocr"
  | "ai";

export interface ToolFAQ {
  q: string;
  a: string;
}

export interface ToolDefinition {
  slug: string;
  name: string;
  shortName: string;
  category: ToolCategory;
  icon: LucideIcon;
  color: string; // tailwind gradient
  tagline: string;
  description: string;
  longDescription: string;
  features: string[];
  howTo: string[];
  faqs: ToolFAQ[];
  keywords: string[];
  trending?: boolean;
  featured?: boolean;
  comingSoon?: boolean;
  // related slugs
  related?: string[];
}

export const categoryMeta: Record<
  ToolCategory,
  { label: string; description: string; gradient: string }
> = {
  optimize: {
    label: "Optimize",
    description: "Reduce, compress, and tune your PDFs for performance.",
    gradient: "from-emerald-500 to-teal-500",
  },
  organize: {
    label: "Organize",
    description: "Merge, split, rotate, and rearrange PDF pages.",
    gradient: "from-violet-500 to-fuchsia-500",
  },
  convert: {
    label: "Convert",
    description: "Convert PDFs to and from popular file formats.",
    gradient: "from-sky-500 to-blue-600",
  },
  edit: {
    label: "Edit",
    description: "Annotate, watermark, sign, and edit PDF content.",
    gradient: "from-amber-500 to-orange-500",
  },
  secure: {
    label: "Secure",
    description: "Protect, unlock, and redact sensitive PDFs.",
    gradient: "from-rose-500 to-pink-600",
  },
  ocr: {
    label: "OCR",
    description: "Extract text from scanned documents and images.",
    gradient: "from-indigo-500 to-purple-600",
  },
  ai: {
    label: "AI",
    description: "AI-powered PDF intelligence — coming soon.",
    gradient: "from-cyan-500 to-blue-500",
  },
};

export const tools: ToolDefinition[] = [
  {
    slug: "compress-pdf",
    name: "Compress PDF",
    shortName: "Compress",
    category: "optimize",
    icon: Archive,
    color: "from-emerald-500 to-teal-500",
    tagline: "Reduce PDF size up to 90% — without losing quality.",
    description:
      "Smart PDF compression engine with target size, quality presets, and batch mode. Runs entirely in your browser.",
    longDescription:
      "Compress large PDF files while preserving readable quality. Choose from extreme, balanced, or high-quality presets, or set a target file size in KB. Batch-compress dozens of PDFs at once and download them as a ZIP.",
    features: [
      "Smart compression engine",
      "Target file size mode (KB)",
      "Extreme compression preset",
      "Quality presets (Low / Medium / High)",
      "Batch compression",
      "Live preview & before/after comparison",
      "ZIP download",
      "Drag-and-drop upload",
      "Compression analytics",
    ],
    howTo: [
      "Drop your PDF file(s) into the upload area.",
      "Pick a quality preset or enter a target size in KB.",
      "Click Compress and let the engine process locally.",
      "Download the compressed PDF or a ZIP of all results.",
    ],
    faqs: [
      {
        q: "Is my PDF uploaded to a server?",
        a: "No. Compression happens entirely in your browser — your file never leaves your device.",
      },
      {
        q: "What is the maximum file size?",
        a: "GoluPDF supports PDFs up to 200 MB per file in the browser. For very large batches we recommend splitting them into smaller groups.",
      },
      {
        q: "Will compression hurt the quality?",
        a: "The Balanced preset preserves visual quality for most documents. Use Extreme only when the smallest file size is critical.",
      },
    ],
    keywords: ["compress pdf", "reduce pdf size", "pdf compressor online", "shrink pdf"],
    trending: true,
    featured: true,
    related: ["merge-pdf", "split-pdf", "pdf-to-jpg"],
  },
  {
    slug: "merge-pdf",
    name: "Merge PDF",
    shortName: "Merge",
    category: "organize",
    icon: Combine,
    color: "from-violet-500 to-fuchsia-500",
    tagline: "Combine multiple PDFs into one — drag, drop, done.",
    description:
      "Merge unlimited PDF files with drag-and-drop ordering and page-level previews.",
    longDescription:
      "Drag and drop multiple PDF files, reorder them visually, and combine them into a single PDF instantly. Works with password-protected PDFs and preserves bookmarks where possible.",
    features: [
      "Drag-and-drop ordering",
      "Merge unlimited PDFs",
      "Page-level previews",
      "Rearrange before merging",
      "Combine password-protected PDFs",
      "Instant client-side export",
    ],
    howTo: [
      "Drop two or more PDF files into the upload area.",
      "Drag the file cards to set the order you want.",
      "Click Merge to combine them into a single PDF.",
      "Download your merged file.",
    ],
    faqs: [
      {
        q: "How many PDFs can I merge?",
        a: "There is no fixed limit. Most browsers comfortably handle 50+ PDFs at once.",
      },
      {
        q: "Are bookmarks and metadata preserved?",
        a: "Page content and standard metadata are preserved. Complex bookmarks may need manual re-creation.",
      },
    ],
    keywords: ["merge pdf", "combine pdf", "join pdf files", "pdf merger"],
    trending: true,
    featured: true,
    related: ["split-pdf", "compress-pdf", "pdf-page-organizer"],
  },
  {
    slug: "split-pdf",
    name: "Split PDF",
    shortName: "Split",
    category: "organize",
    icon: Scissors,
    color: "from-violet-500 to-fuchsia-500",
    tagline: "Split a PDF by page range or extract every page.",
    description:
      "Split a PDF into multiple files by page range, every page, or custom extracted pages.",
    longDescription:
      "Quickly split a PDF using flexible modes — by page range, every page as its own PDF, or extract specific pages. Preview before exporting and download a ZIP of all output files.",
    features: [
      "Split by page range",
      "Split every page",
      "Extract custom pages",
      "Preview pages",
      "Batch split mode",
    ],
    howTo: [
      "Upload your PDF.",
      "Pick a split mode and define ranges or pages.",
      "Click Split to generate the output PDFs.",
      "Download the resulting files as a ZIP.",
    ],
    faqs: [
      {
        q: "Can I split into custom-sized chunks?",
        a: "Yes — specify ranges like 1-3, 4-6, 7-9 to create multiple custom PDFs in one click.",
      },
    ],
    keywords: ["split pdf", "extract pdf pages", "pdf splitter", "separate pdf pages"],
    trending: true,
    related: ["merge-pdf", "extract-pdf-pages", "pdf-page-organizer"],
  },
  {
    slug: "pdf-to-jpg",
    name: "PDF to JPG",
    shortName: "PDF→JPG",
    category: "convert",
    icon: FileImage,
    color: "from-sky-500 to-blue-600",
    tagline: "Convert every page of a PDF to a high-quality JPG.",
    description:
      "Export PDF pages as HD JPG images with custom quality and selectable pages.",
    longDescription:
      "Render any PDF into JPG images. Pick a quality level, select specific pages, and download a ZIP of all images.",
    features: [
      "HD export",
      "Custom JPG quality",
      "Page selection",
      "ZIP export",
      "Instant page preview",
    ],
    howTo: [
      "Upload a PDF.",
      "Pick the quality and pages to export.",
      "Click Convert to render JPGs.",
      "Download images individually or as a ZIP.",
    ],
    faqs: [
      {
        q: "What quality should I use?",
        a: "Use 90% for printable quality and 70% for web/email use.",
      },
    ],
    keywords: ["pdf to jpg", "pdf to image", "convert pdf to jpg", "pdf to jpeg"],
    featured: true,
    related: ["jpg-to-pdf", "pdf-to-word", "compress-pdf"],
  },
  {
    slug: "jpg-to-pdf",
    name: "JPG to PDF",
    shortName: "JPG→PDF",
    category: "convert",
    icon: ImageIcon,
    color: "from-sky-500 to-blue-600",
    tagline: "Combine images into a single, beautifully formatted PDF.",
    description:
      "Drag, drop, and reorder JPGs to build a PDF with custom margins, page size, and orientation.",
    longDescription:
      "Upload JPG, PNG, or WebP images, reorder them visually, choose page size and orientation, then export a single high-quality PDF.",
    features: [
      "Drag-and-drop ordering",
      "Page size options (A4, Letter, Legal)",
      "Custom margins",
      "Orientation control",
      "Bulk image upload",
    ],
    howTo: [
      "Upload one or more images.",
      "Reorder them and pick page settings.",
      "Click Convert to generate your PDF.",
      "Download the final PDF.",
    ],
    faqs: [
      {
        q: "Which image formats are supported?",
        a: "JPG, JPEG, PNG, and WebP are supported.",
      },
    ],
    keywords: ["jpg to pdf", "image to pdf", "convert jpg to pdf", "photos to pdf"],
    featured: true,
    related: ["pdf-to-jpg", "merge-pdf", "compress-pdf"],
  },
  {
    slug: "pdf-page-organizer",
    name: "PDF Page Organizer",
    shortName: "Organizer",
    category: "organize",
    icon: LayoutGrid,
    color: "from-violet-500 to-fuchsia-500",
    tagline: "Reorder, rotate, duplicate, and delete pages visually.",
    description:
      "A visual page-level editor for reordering, rotating, duplicating, and removing PDF pages.",
    longDescription:
      "Drag and drop PDF pages into any order. Rotate, duplicate, or delete pages with a single click — then export a brand-new PDF.",
    features: [
      "Drag-and-drop pages",
      "Rotate pages",
      "Duplicate pages",
      "Delete pages",
      "Visual reorder grid",
    ],
    howTo: [
      "Upload a PDF.",
      "Drag pages to reorder, click to rotate or remove.",
      "Click Save to export the result.",
    ],
    faqs: [
      { q: "Can I reorder hundreds of pages?", a: "Yes — the grid is virtualized for smooth performance." },
    ],
    keywords: ["organize pdf pages", "reorder pdf pages", "pdf page organizer"],
    related: ["merge-pdf", "split-pdf", "rotate-pdf"],
  },
  {
    slug: "remove-pdf-pages",
    name: "Remove PDF Pages",
    shortName: "Remove Pages",
    category: "organize",
    icon: Trash2,
    color: "from-violet-500 to-fuchsia-500",
    tagline: "Delete specific pages from a PDF in seconds.",
    description: "Visual page selector with multi-delete and instant preview.",
    longDescription:
      "Pick the pages you want to remove from a PDF and export the result. Works with hundreds of pages and large files.",
    features: ["Visual page selector", "Multi-delete", "Preview mode", "Instant processing"],
    howTo: ["Upload a PDF.", "Click pages you want to delete.", "Export the cleaned PDF."],
    faqs: [{ q: "Can I undo a deletion?", a: "Yes — toggle pages back on before exporting." }],
    keywords: ["remove pdf pages", "delete pages from pdf"],
    related: ["pdf-page-organizer", "split-pdf", "extract-pdf-pages"],
  },
  {
    slug: "rotate-pdf",
    name: "Rotate PDF",
    shortName: "Rotate",
    category: "organize",
    icon: RotateCw,
    color: "from-violet-500 to-fuchsia-500",
    tagline: "Rotate one page or all pages — saved permanently.",
    description: "Rotate selected or all pages with a visual preview and batch mode.",
    longDescription: "Fix sideways scans or upside-down pages. Rotate by 90, 180, or 270 degrees and save.",
    features: [
      "Rotate selected pages",
      "Batch rotate",
      "Visual preview",
      "Smart orientation detection",
    ],
    howTo: ["Upload a PDF.", "Pick the pages and rotation angle.", "Save the rotated PDF."],
    faqs: [{ q: "Is the rotation permanent?", a: "Yes — exported PDFs render correctly in every reader." }],
    keywords: ["rotate pdf", "rotate pdf pages", "fix sideways pdf"],
    related: ["pdf-page-organizer", "remove-pdf-pages"],
  },
  {
    slug: "extract-pdf-pages",
    name: "Extract PDF Pages",
    shortName: "Extract",
    category: "organize",
    icon: FileOutput,
    color: "from-violet-500 to-fuchsia-500",
    tagline: "Pull selected pages out into a brand-new PDF.",
    description: "Visually pick the pages you want and export them as a new PDF.",
    longDescription:
      "Select specific pages or ranges from a PDF and export them as a clean new file. Perfect for sharing only the relevant sections.",
    features: ["Select pages visually", "Extract ranges", "Merge extracted pages", "Preview before export"],
    howTo: ["Upload a PDF.", "Click the pages you want.", "Click Extract and download."],
    faqs: [{ q: "Can I extract non-consecutive pages?", a: "Yes — pick any combination and they'll be merged in order." }],
    keywords: ["extract pdf pages", "pull pages from pdf"],
    related: ["split-pdf", "remove-pdf-pages", "pdf-page-organizer"],
  },
  {
    slug: "add-page-numbers",
    name: "Add Page Numbers",
    shortName: "Page Numbers",
    category: "edit",
    icon: Hash,
    color: "from-amber-500 to-orange-500",
    tagline: "Add stylish, professional page numbers to any PDF.",
    description: "Customizable page numbering with positioning, fonts, and ranges.",
    longDescription:
      "Add page numbers to any PDF with full control over position, font size, format, and starting page.",
    features: [
      "Custom styles",
      "Positioning control (6 positions)",
      "Font customization",
      "Page range support",
    ],
    howTo: ["Upload a PDF.", "Pick a position and style.", "Click Apply and download."],
    faqs: [{ q: "Can I start numbering from page 3?", a: "Yes — set both the starting page and starting number." }],
    keywords: ["add page numbers to pdf", "pdf page numbers"],
    related: ["pdf-watermark-tool", "pdf-metadata-editor"],
  },
  {
    slug: "pdf-password-protector",
    name: "PDF Password Protector",
    shortName: "Protect",
    category: "secure",
    icon: Lock,
    color: "from-rose-500 to-pink-600",
    tagline: "Encrypt PDFs with a password — built-in browser security.",
    description: "Add AES-style password protection with permission controls.",
    longDescription:
      "Encrypt PDFs with a strong password directly in your browser. Configure permissions for printing, copying, and editing.",
    features: ["Encryption", "Password security", "Permission controls", "Secure export"],
    howTo: ["Upload a PDF.", "Set a password and permissions.", "Download the protected PDF."],
    faqs: [
      { q: "What encryption is used?", a: "Standard PDF AES-128 encryption supported by all modern PDF readers." },
    ],
    keywords: ["protect pdf with password", "encrypt pdf", "secure pdf"],
    trending: true,
    related: ["pdf-password-remover", "pdf-redactor"],
  },
  {
    slug: "pdf-password-remover",
    name: "PDF Password Remover",
    shortName: "Unlock",
    category: "secure",
    icon: Unlock,
    color: "from-rose-500 to-pink-600",
    tagline: "Unlock PDFs you own — fast and private.",
    description: "Remove the password from a PDF you own with secure local processing.",
    longDescription:
      "Remove the password from PDF files you own. Processing happens locally — your password never leaves your device.",
    features: ["Unlock PDFs", "Secure processing", "Batch unlock"],
    howTo: ["Upload a password-protected PDF.", "Enter the current password.", "Download the unlocked PDF."],
    faqs: [
      { q: "Can I unlock a PDF I don't have the password for?", a: "No — you must know the original password. We do not crack passwords." },
    ],
    keywords: ["remove pdf password", "unlock pdf"],
    related: ["pdf-password-protector"],
  },
  {
    slug: "pdf-watermark-tool",
    name: "PDF Watermark Tool",
    shortName: "Watermark",
    category: "edit",
    icon: Droplets,
    color: "from-amber-500 to-orange-500",
    tagline: "Add text or image watermarks to PDFs in seconds.",
    description: "Tile or position watermarks with full opacity, rotation, and color control.",
    longDescription:
      "Add a custom text or image watermark to any PDF page. Control opacity, rotation, color, and tiling for full visual flexibility.",
    features: [
      "Text watermark",
      "Image watermark",
      "Opacity control",
      "Tiled watermark",
      "Page positioning",
    ],
    howTo: ["Upload a PDF.", "Add your watermark text or image.", "Adjust opacity and position.", "Export."],
    faqs: [{ q: "Will the watermark stay editable?", a: "No — once exported, the watermark is rendered into each page permanently." }],
    keywords: ["pdf watermark", "add watermark to pdf"],
    related: ["pdf-signer", "add-page-numbers"],
  },
  {
    slug: "pdf-signer",
    name: "PDF Signer",
    shortName: "Sign",
    category: "edit",
    icon: PenTool,
    color: "from-amber-500 to-orange-500",
    tagline: "Sign PDFs with a drawn, typed, or uploaded signature.",
    description: "Place signatures anywhere on a PDF — fast, free, and secure.",
    longDescription:
      "Add a drawn, typed, or uploaded signature to any PDF page. Drag to position, resize, and download a signed copy.",
    features: ["Draw signature", "Upload signature", "Type signature", "Positioning system"],
    howTo: ["Upload a PDF.", "Create or upload your signature.", "Place it on the right page.", "Download."],
    faqs: [{ q: "Is this legally binding?", a: "Visual signatures are accepted in many jurisdictions — verify locally for legal contracts." }],
    keywords: ["sign pdf online", "pdf signer", "esign pdf"],
    trending: true,
    related: ["pdf-watermark-tool", "pdf-annotator"],
  },
  {
    slug: "pdf-to-word",
    name: "PDF to Word",
    shortName: "PDF→DOCX",
    category: "convert",
    icon: FileText,
    color: "from-sky-500 to-blue-600",
    tagline: "Convert PDFs to editable Word documents.",
    description: "Extract structured text from PDFs into editable DOCX files.",
    longDescription:
      "Convert PDFs to .docx format with formatting preservation for headings, lists, and basic styling. OCR-ready architecture for scanned PDFs.",
    features: [
      "Editable DOCX export",
      "Formatting preservation",
      "OCR-ready structure (placeholder)",
    ],
    howTo: ["Upload a PDF.", "Click Convert.", "Download the DOCX file."],
    faqs: [
      { q: "Will the layout be perfect?", a: "Standard text-based PDFs convert cleanly. Complex layouts may need light cleanup." },
    ],
    keywords: ["pdf to word", "pdf to docx", "convert pdf to word"],
    featured: true,
    trending: true,
    related: ["word-to-pdf", "pdf-to-jpg", "ocr-pdf-tool"],
  },
  {
    slug: "word-to-pdf",
    name: "Word to PDF",
    shortName: "DOCX→PDF",
    category: "convert",
    icon: FileType,
    color: "from-sky-500 to-blue-600",
    tagline: "Convert Word documents to clean, professional PDFs.",
    description: "Export DOCX files as PDFs with formatting retention and batch upload.",
    longDescription:
      "Drop your Word documents and convert them to high-quality PDFs. Supports batch uploads.",
    features: ["High-quality conversion", "Formatting retention", "Batch upload"],
    howTo: ["Upload one or more DOCX files.", "Click Convert.", "Download a ZIP of PDFs."],
    faqs: [{ q: "Are images preserved?", a: "Yes — embedded images are preserved at high quality." }],
    keywords: ["word to pdf", "docx to pdf", "convert word to pdf"],
    related: ["pdf-to-word"],
  },
  {
    slug: "pdf-to-excel",
    name: "PDF to Excel",
    shortName: "PDF→XLSX",
    category: "convert",
    icon: FileSpreadsheet,
    color: "from-sky-500 to-blue-600",
    tagline: "Extract tables from PDFs into editable spreadsheets.",
    description: "Detect tables and export to spreadsheet-ready CSV or XLSX.",
    longDescription:
      "Pull tabular data out of any PDF and export to a clean spreadsheet. Page-level selection makes it easy to grab just the data you need.",
    features: ["Table extraction", "Spreadsheet-ready export", "Page selection"],
    howTo: ["Upload a PDF.", "Pick the pages with tables.", "Click Convert and download."],
    faqs: [{ q: "Does it work for scanned tables?", a: "Scanned tables need OCR first — see our OCR PDF Tool." }],
    keywords: ["pdf to excel", "pdf to xlsx", "extract tables from pdf"],
    related: ["excel-to-pdf", "ocr-pdf-tool"],
  },
  {
    slug: "excel-to-pdf",
    name: "Excel to PDF",
    shortName: "XLSX→PDF",
    category: "convert",
    icon: Table,
    color: "from-sky-500 to-blue-600",
    tagline: "Export spreadsheets to print-ready PDFs.",
    description: "Convert XLSX/CSV files to PDFs with sheet selection and print fit controls.",
    longDescription:
      "Render your Excel spreadsheets as polished PDFs. Pick the sheets you want and choose page-fit settings.",
    features: ["Sheet selection", "Print optimization", "Page-fit controls"],
    howTo: ["Upload your spreadsheet.", "Pick sheets and page fit.", "Convert and download."],
    faqs: [{ q: "Are formulas preserved?", a: "Calculated values are exported. Formulas themselves are not editable in PDF format." }],
    keywords: ["excel to pdf", "xlsx to pdf"],
    related: ["pdf-to-excel"],
  },
  {
    slug: "pdf-to-powerpoint",
    name: "PDF to PowerPoint",
    shortName: "PDF→PPT",
    category: "convert",
    icon: Presentation,
    color: "from-sky-500 to-blue-600",
    tagline: "Turn PDFs into editable PowerPoint slides.",
    description: "Slide-by-slide extraction with editable layouts.",
    longDescription:
      "Convert any PDF into a PowerPoint presentation with editable text and layouts.",
    features: ["Slide extraction", "Editable PPT export", "Layout preservation"],
    howTo: ["Upload a PDF.", "Convert to PPTX.", "Download the slides."],
    faqs: [{ q: "Are animations preserved?", a: "Static layouts and text are preserved. Animations need to be added back manually." }],
    keywords: ["pdf to powerpoint", "pdf to pptx", "pdf to ppt"],
    related: ["powerpoint-to-pdf"],
  },
  {
    slug: "powerpoint-to-pdf",
    name: "PowerPoint to PDF",
    shortName: "PPT→PDF",
    category: "convert",
    icon: FilePlus2,
    color: "from-sky-500 to-blue-600",
    tagline: "Export presentations as polished, shareable PDFs.",
    description: "PPTX to PDF conversion with HD export and slide quality control.",
    longDescription:
      "Drop your PowerPoint deck and convert it to a high-quality PDF.",
    features: ["Presentation optimization", "HD export", "Slide quality control"],
    howTo: ["Upload a PPTX file.", "Pick quality.", "Convert and download."],
    faqs: [{ q: "Does it embed fonts?", a: "Yes — exported PDFs are self-contained." }],
    keywords: ["powerpoint to pdf", "pptx to pdf"],
    related: ["pdf-to-powerpoint"],
  },
  {
    slug: "ocr-pdf-tool",
    name: "OCR PDF Tool",
    shortName: "OCR",
    category: "ocr",
    icon: ScanText,
    color: "from-indigo-500 to-purple-600",
    tagline: "Make scanned PDFs searchable and selectable.",
    description: "Optical Character Recognition for scanned PDFs and images.",
    longDescription:
      "Run OCR over scanned PDFs to make text selectable, searchable, and copy-friendly. Multi-language support is in active development.",
    features: [
      "Text recognition UI",
      "Selectable text extraction",
      "Multi-language support (placeholder)",
      "Searchable PDF output",
    ],
    howTo: ["Upload a scanned PDF.", "Pick a language.", "Click OCR and download the searchable PDF."],
    faqs: [
      { q: "Which languages are supported?", a: "English is fully supported. Additional languages roll out monthly." },
    ],
    keywords: ["ocr pdf", "make pdf searchable", "pdf text extraction"],
    related: ["pdf-to-word", "scan-to-pdf"],
  },
  {
    slug: "scan-to-pdf",
    name: "Scan to PDF",
    shortName: "Scan",
    category: "ocr",
    icon: ScanLine,
    color: "from-indigo-500 to-purple-600",
    tagline: "Capture documents with your camera and export as PDF.",
    description: "A mobile-style scanner with edge detection, auto-crop, and filters.",
    longDescription:
      "Use your phone or webcam to scan documents. The tool detects page edges, auto-crops, and lets you tweak filters before exporting a clean PDF.",
    features: [
      "Mobile-style scanner UI",
      "Edge detection",
      "Auto crop",
      "Filters",
      "Document enhancement",
    ],
    howTo: ["Tap Scan to capture.", "Auto-crop and adjust filters.", "Export as PDF."],
    faqs: [{ q: "Does it work on iPhone?", a: "Yes — Safari supports the camera capture API used by the scanner." }],
    keywords: ["scan to pdf", "document scanner", "scanner online"],
    related: ["ocr-pdf-tool", "jpg-to-pdf"],
  },
  {
    slug: "pdf-crop-tool",
    name: "PDF Crop Tool",
    shortName: "Crop",
    category: "edit",
    icon: Crop,
    color: "from-amber-500 to-orange-500",
    tagline: "Trim margins and crop pages with pixel precision.",
    description: "Crop PDF pages to remove margins or focus on specific regions.",
    longDescription:
      "Drag a crop region across pages to remove unwanted margins or focus on a specific area. Apply per-page or to the whole document.",
    features: ["Custom crop", "Margin removal", "Page-wise crop", "Preview comparison"],
    howTo: ["Upload a PDF.", "Drag a crop region.", "Apply to selected pages.", "Export the cropped PDF."],
    faqs: [{ q: "Will text be cut off?", a: "Only what you exclude with the crop region — preview before exporting." }],
    keywords: ["crop pdf", "trim pdf margins"],
    related: ["pdf-page-organizer", "rotate-pdf"],
  },
  {
    slug: "pdf-redactor",
    name: "PDF Redactor",
    shortName: "Redact",
    category: "secure",
    icon: EyeOff,
    color: "from-rose-500 to-pink-600",
    tagline: "Permanently remove sensitive content from PDFs.",
    description: "Black-box redaction and blur for sensitive information.",
    longDescription:
      "Redact sensitive content with permanent black boxes or blur effects. Preview every page to make sure nothing leaks.",
    features: ["Blur sensitive data", "Black box redaction", "Permanent removal", "Page preview"],
    howTo: ["Upload a PDF.", "Drag rectangles over sensitive areas.", "Apply redaction.", "Export the redacted PDF."],
    faqs: [{ q: "Is the redacted content recoverable?", a: "No — exported redactions are flattened into the page bitmap." }],
    keywords: ["redact pdf", "blur pdf", "hide pdf content"],
    related: ["pdf-password-protector", "pdf-metadata-editor"],
  },
  {
    slug: "pdf-annotator",
    name: "PDF Annotator",
    shortName: "Annotate",
    category: "edit",
    icon: Highlighter,
    color: "from-amber-500 to-orange-500",
    tagline: "Highlight, comment, and mark up PDFs with ease.",
    description: "Drawing, highlighting, sticky notes, and shapes — directly in your browser.",
    longDescription:
      "Annotate PDFs with a full toolkit — highlights, freehand drawing, sticky notes, and shapes. Export the annotated copy when you're done.",
    features: ["Highlights", "Comments", "Drawing tools", "Sticky notes", "Shapes"],
    howTo: ["Upload a PDF.", "Pick a tool.", "Annotate the pages.", "Export the annotated PDF."],
    faqs: [{ q: "Are annotations editable later?", a: "Yes — exported PDFs preserve annotations as standard PDF objects." }],
    keywords: ["annotate pdf", "highlight pdf", "pdf annotator online"],
    related: ["pdf-signer", "pdf-watermark-tool"],
  },
  {
    slug: "pdf-metadata-editor",
    name: "PDF Metadata Editor",
    shortName: "Metadata",
    category: "edit",
    icon: Tags,
    color: "from-amber-500 to-orange-500",
    tagline: "Edit PDF title, author, and keywords — or strip them entirely.",
    description: "Update or remove metadata from a PDF for privacy or consistency.",
    longDescription:
      "View and edit PDF metadata — title, author, subject, keywords, producer — or remove all metadata for privacy.",
    features: ["Title editing", "Author editing", "Keyword editing", "Metadata removal"],
    howTo: ["Upload a PDF.", "Edit the fields you need.", "Click Save and download."],
    faqs: [{ q: "Why remove metadata?", a: "Metadata can leak author names and timestamps. Stripping it is a quick privacy win." }],
    keywords: ["pdf metadata editor", "edit pdf properties", "remove pdf metadata"],
    related: ["pdf-redactor", "pdf-password-protector"],
  },
  {
    slug: "bulk-pdf-converter",
    name: "Bulk PDF Converter",
    shortName: "Bulk Convert",
    category: "convert",
    icon: Boxes,
    color: "from-sky-500 to-blue-600",
    tagline: "Queue dozens of PDFs and convert them in one click.",
    description: "Multi-format conversion with queue processing and ZIP export.",
    longDescription:
      "Drop a folder of mixed files and convert them all in one batch — PDF↔DOCX, PDF↔JPG, PDF↔XLSX, and more. Track progress in a live queue.",
    features: ["Multi-format conversion", "Queue processing", "ZIP export", "Drag-and-drop workflow"],
    howTo: ["Drop files into the queue.", "Pick the target format.", "Hit Run.", "Download a single ZIP."],
    faqs: [{ q: "Is there a queue limit?", a: "Up to 100 files per batch in the browser." }],
    keywords: ["bulk pdf converter", "batch pdf convert"],
    related: ["pdf-to-word", "pdf-to-jpg", "compress-pdf"],
  },
  {
    slug: "ebook-to-pdf",
    name: "Ebook to PDF",
    shortName: "Ebook→PDF",
    category: "convert",
    icon: BookOpen,
    color: "from-sky-500 to-blue-600",
    tagline: "Convert EPUB and MOBI files to clean, readable PDFs.",
    description: "Ebook-to-PDF with formatting preservation.",
    longDescription:
      "Drop your EPUB or MOBI ebooks and turn them into reader-friendly PDFs while preserving chapters and styling.",
    features: ["EPUB support", "MOBI support", "Formatting preservation"],
    howTo: ["Upload an ebook.", "Pick page size.", "Convert and download."],
    faqs: [{ q: "Does it support DRM-protected files?", a: "No — DRM-locked ebooks cannot be converted." }],
    keywords: ["ebook to pdf", "epub to pdf", "mobi to pdf"],
    related: ["bulk-pdf-converter", "pdf-to-word"],
  },
  {
    slug: "pdf-comparison-tool",
    name: "PDF Comparison Tool",
    shortName: "Compare",
    category: "edit",
    icon: GitCompareArrows,
    color: "from-amber-500 to-orange-500",
    tagline: "Spot every change between two PDF versions.",
    description: "Visual and text diff with highlighted changes side-by-side.",
    longDescription:
      "Compare two PDFs side by side. Highlights additions, deletions, and modifications across pages and text.",
    features: ["Visual diff", "Text diff", "Highlighted changes", "Side-by-side comparison"],
    howTo: ["Upload two PDFs.", "Click Compare.", "Review highlighted differences."],
    faqs: [{ q: "Does it ignore whitespace?", a: "Yes — toggle whitespace sensitivity in the options panel." }],
    keywords: ["compare pdfs", "pdf diff", "pdf comparison tool"],
    related: ["pdf-annotator", "pdf-metadata-editor"],
  },
  {
    slug: "ai-pdf-summarizer",
    name: "AI PDF Summarizer",
    shortName: "Summarize",
    category: "ai",
    icon: Sparkles,
    color: "from-cyan-500 to-blue-500",
    tagline: "AI-generated summaries and key points from any PDF.",
    description: "An AI-ready summarizer with key-point extraction.",
    longDescription:
      "Get crisp summaries and bullet-point key takeaways from any PDF. Built on a privacy-first AI architecture rolling out in stages.",
    features: [
      "AI-ready architecture",
      "Summary UI",
      "Key points section",
      "Future model integration placeholder",
    ],
    howTo: ["Upload a PDF.", "Click Summarize.", "Read the summary and key points."],
    faqs: [
      { q: "How accurate is the summary?", a: "Output quality depends on document length and clarity. We continuously upgrade the model." },
      { q: "Is the file uploaded to the cloud?", a: "Initial release runs locally with stub responses; cloud AI is opt-in." },
    ],
    keywords: ["ai pdf summarizer", "summarize pdf", "pdf summary"],
    trending: true,
    related: ["pdf-to-word", "ocr-pdf-tool"],
  },
];

export const toolBySlug = new Map(tools.map((t) => [t.slug, t]));

export function getRelated(slug: string, limit = 4): ToolDefinition[] {
  const tool = toolBySlug.get(slug);
  if (!tool) return tools.slice(0, limit);
  const explicit = (tool.related || []).map((s) => toolBySlug.get(s)).filter(Boolean) as ToolDefinition[];
  if (explicit.length >= limit) return explicit.slice(0, limit);
  const sameCategory = tools.filter((t) => t.category === tool.category && t.slug !== tool.slug && !explicit.includes(t));
  return [...explicit, ...sameCategory].slice(0, limit);
}

export function getToolsByCategory(category: ToolCategory): ToolDefinition[] {
  return tools.filter((t) => t.category === category);
}

export const categories: ToolCategory[] = [
  "optimize",
  "organize",
  "convert",
  "edit",
  "secure",
  "ocr",
  "ai",
];
