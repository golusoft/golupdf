import type { Metadata } from "next";
import { ToolsBrowser } from "@/components/tools/tools-browser";
import { tools } from "@/data/tools";
import { absoluteUrl } from "@/lib/utils";

export const metadata: Metadata = {
  title: "All PDF Tools — 30+ Premium Online Utilities",
  description:
    "Browse all 30+ free PDF tools from GoluPDF. Compress, merge, split, convert, edit, sign, and protect PDFs — all in your browser.",
  alternates: { canonical: "/tools" },
  openGraph: {
    title: "All PDF Tools — GoluPDF",
    description: "Browse all 30+ free online PDF tools.",
    url: absoluteUrl("/tools"),
  },
};

export default function ToolsPage() {
  return (
    <div className="container py-12 md:py-16">
      <div className="mx-auto max-w-3xl text-center">
        <h1 className="text-balance text-4xl font-bold tracking-tight md:text-5xl">
          Every PDF tool you'll ever need
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
          Search, filter, and pick from {tools.length}+ premium PDF utilities — all running in your browser.
        </p>
      </div>
      <div className="mt-10">
        <ToolsBrowser />
      </div>
    </div>
  );
}
