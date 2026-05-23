"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Product Designer · Figma",
    quote:
      "GoluPDF replaced three paid tools in our workflow. The compression results are wild — 8MB docs becoming 600KB without losing fidelity.",
  },
  {
    name: "Marcus Reyes",
    role: "Operations Lead",
    quote:
      "We process hundreds of PDFs daily. The bulk converter alone saved my team ~6 hours per week.",
  },
  {
    name: "Aisha Patel",
    role: "Startup Founder",
    quote:
      "Beautiful UI, fast as hell, and everything runs in the browser — exactly what I want for client documents.",
  },
  {
    name: "David Kim",
    role: "Engineer · Stripe",
    quote:
      "The merge and split workflow is best-in-class. Drag-and-drop just feels right.",
  },
];

export function Testimonials() {
  return (
    <section className="container py-20">
      <div className="mx-auto mb-10 max-w-3xl text-center">
        <h2 className="text-balance text-3xl font-bold tracking-tight md:text-4xl">
          Loved by professionals worldwide
        </h2>
        <p className="mt-3 text-muted-foreground">
          From freelancers to Fortune 500 teams — GoluPDF is the toolkit they reach for.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {testimonials.map((t, i) => (
          <motion.figure
            key={t.name}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="rounded-2xl border border-border bg-card p-6"
          >
            <div className="flex gap-0.5 text-amber-500">
              {Array.from({ length: 5 }).map((_, j) => (
                <Star key={j} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <blockquote className="mt-3 text-sm leading-relaxed">"{t.quote}"</blockquote>
            <figcaption className="mt-4 text-xs">
              <div className="font-semibold">{t.name}</div>
              <div className="text-muted-foreground">{t.role}</div>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  );
}
