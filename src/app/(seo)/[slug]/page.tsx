import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { programmaticPages, programmaticBySlug } from "@/data/programmatic";
import { toolBySlug } from "@/data/tools";
import { ToolRunner } from "@/components/tools/runners";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { absoluteUrl } from "@/lib/utils";

export function generateStaticParams() {
  return programmaticPages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = programmaticBySlug.get(slug);
  if (!p) return { title: "Not found" };
  return {
    title: p.title,
    description: p.description,
    alternates: { canonical: `/${p.slug}` },
    openGraph: { title: p.title, description: p.description, url: absoluteUrl(`/${p.slug}`) },
  };
}

export default async function ProgrammaticPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = programmaticBySlug.get(slug);
  if (!p) notFound();
  const tool = toolBySlug.get(p.toolSlug)!;
  const related = p.related.map((s) => toolBySlug.get(s)).filter(Boolean) as NonNullable<ReturnType<typeof toolBySlug.get>>[];

  return (
    <div className="container py-10">
      <nav className="mb-4 flex items-center gap-1 text-xs text-muted-foreground">
        <Link href="/" className="hover:text-foreground">Home</Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-foreground">{p.h1}</span>
      </nav>

      <div className="mx-auto max-w-3xl text-center">
        <h1 className="text-balance text-3xl font-bold tracking-tight md:text-5xl">{p.h1}</h1>
        <p className="mt-3 text-balance text-muted-foreground md:text-lg">{p.intro}</p>
      </div>

      <div className="mx-auto mt-10 max-w-3xl">
        <ToolRunner tool={tool} />
      </div>

      <section className="mx-auto mt-12 max-w-3xl">
        <h2 className="text-2xl font-bold tracking-tight">FAQs</h2>
        <div className="mt-4 rounded-2xl border border-border bg-card px-6">
          <Accordion type="single" collapsible>
            {p.faqs.map((f, i) => (
              <AccordionItem key={i} value={`p-${i}`}>
                <AccordionTrigger>{f.q}</AccordionTrigger>
                <AccordionContent>{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section className="mx-auto mt-12 max-w-5xl">
        <h2 className="text-2xl font-bold tracking-tight">Related tools</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {related.map((r) => (
            <Link
              key={r.slug}
              href={`/tools/${r.slug}`}
              className="group rounded-2xl border border-border bg-card p-5 transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <div className={`mb-3 grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br ${r.color} text-white`}>
                <r.icon className="h-4 w-4" />
              </div>
              <div className="text-sm font-semibold">{r.name}</div>
              <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{r.tagline}</p>
            </Link>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Button asChild variant="outline"><Link href={`/tools/${tool.slug}`}>Open the {tool.name} tool</Link></Button>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: p.faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        }}
      />
    </div>
  );
}
