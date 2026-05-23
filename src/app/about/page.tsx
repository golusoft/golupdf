import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { tools, categories } from "@/data/tools";

export const metadata: Metadata = {
  title: "About GoluPDF",
  description: "GoluPDF is an independent PDF tools company building the fastest, most private toolkit on the web.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="container py-12">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-balance text-4xl font-bold tracking-tight md:text-5xl">About GoluPDF</h1>
        <p className="mt-4 text-base text-muted-foreground md:text-lg">
          GoluPDF is an independent SaaS platform building a premium PDF toolkit
          for everyone — fast, private, and beautifully designed.
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-border bg-card p-6">
            <div className="text-3xl font-bold gradient-text">{tools.length}+</div>
            <div className="mt-1 text-sm font-semibold">PDF tools</div>
          </div>
          <div className="rounded-2xl border border-border bg-card p-6">
            <div className="text-3xl font-bold gradient-text">{categories.length}</div>
            <div className="mt-1 text-sm font-semibold">categories</div>
          </div>
          <div className="rounded-2xl border border-border bg-card p-6">
            <div className="text-3xl font-bold gradient-text">100%</div>
            <div className="mt-1 text-sm font-semibold">browser-based</div>
          </div>
        </div>

        <div className="prose prose-zinc mt-10 max-w-none dark:prose-invert">
          <h2>Our mission</h2>
          <p>
            We believe document tools should respect your privacy by default.
            That's why every GoluPDF tool runs in your browser — your files never
            leave your device unless you opt-in to a cloud feature.
          </p>
          <h2>What's next</h2>
          <p>
            GoluPDF is scaling from {tools.length} tools to 300+ over the next 12 months.
            Our roadmap focuses on AI-assisted workflows, OCR for 30+ languages,
            and an API for developers.
          </p>
        </div>

        <div className="mt-10 flex gap-3">
          <Button asChild variant="gradient"><Link href="/tools">Explore tools</Link></Button>
          <Button asChild variant="outline"><Link href="/contact">Get in touch</Link></Button>
        </div>
      </div>
    </div>
  );
}
