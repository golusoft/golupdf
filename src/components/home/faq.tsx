import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  {
    q: "Is GoluPDF really free?",
    a: "Yes. All 30+ tools are 100% free for personal and professional use. We sustain the project through ethical advertising and an optional Pro plan for power users.",
  },
  {
    q: "Are my files uploaded to a server?",
    a: "No. Most tools run entirely in your browser using pdf-lib. Your files never leave your device, which makes GoluPDF safe for confidential documents.",
  },
  {
    q: "What's the maximum file size?",
    a: "Single files up to 200 MB are supported in modern browsers. For very large PDFs we recommend splitting them first.",
  },
  {
    q: "Does it work on mobile?",
    a: "Yes — every tool is mobile-first and responsive. The Scan to PDF tool even uses your phone's camera.",
  },
  {
    q: "Will the tools change my PDFs visually?",
    a: "Tools are loss-less by default. Compression presets give you control over the quality/size trade-off when you want smaller files.",
  },
  {
    q: "Can I integrate GoluPDF into my own product?",
    a: "API access for compression, merging, and conversions is on the roadmap. Drop us a note via the contact form to join the early-access list.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="border-y border-border/60 bg-secondary/20">
      <div className="container py-20">
        <div className="mx-auto max-w-3xl">
          <div className="mb-8 text-center">
            <h2 className="text-balance text-3xl font-bold tracking-tight md:text-4xl">
              Frequently asked questions
            </h2>
            <p className="mt-3 text-muted-foreground">
              Everything you need to know about GoluPDF.
            </p>
          </div>
          <div className="rounded-3xl border border-border bg-card px-6">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((f, i) => (
                <AccordionItem key={i} value={`item-${i}`}>
                  <AccordionTrigger>{f.q}</AccordionTrigger>
                  <AccordionContent>{f.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        }}
      />
    </section>
  );
}
