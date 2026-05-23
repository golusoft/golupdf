import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import type { ToolDefinition } from "@/data/tools";

export function ToolFAQ({ tool }: { tool: ToolDefinition }) {
  if (!tool.faqs?.length) return null;
  return (
    <section className="mt-16">
      <h2 className="text-2xl font-bold tracking-tight">Frequently asked questions</h2>
      <p className="mt-1 text-sm text-muted-foreground">Everything you should know about the {tool.name} tool.</p>
      <div className="mt-6 rounded-2xl border border-border bg-card px-6">
        <Accordion type="single" collapsible>
          {tool.faqs.map((f, i) => (
            <AccordionItem key={i} value={`f-${i}`}>
              <AccordionTrigger>{f.q}</AccordionTrigger>
              <AccordionContent>{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: tool.faqs.map((f) => ({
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
