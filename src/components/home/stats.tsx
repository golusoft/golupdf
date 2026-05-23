"use client";

import { motion } from "framer-motion";

const stats = [
  { label: "PDF tools", value: "30+", sub: "and rapidly growing" },
  { label: "Files processed", value: "12M+", sub: "in the past year" },
  { label: "Average speed", value: "1.2s", sub: "per document" },
  { label: "Privacy", value: "100%", sub: "browser-side" },
];

export function Stats() {
  return (
    <section className="container py-20">
      <div className="rounded-3xl border border-border bg-gradient-to-br from-secondary/40 via-background to-secondary/40 p-8 md:p-12">
        <div className="grid gap-6 md:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="text-center"
            >
              <div className="text-4xl font-bold tracking-tight gradient-text md:text-5xl">{s.value}</div>
              <div className="mt-2 text-sm font-semibold">{s.label}</div>
              <div className="text-xs text-muted-foreground">{s.sub}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
