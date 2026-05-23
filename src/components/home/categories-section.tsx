"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { categories, categoryMeta, getToolsByCategory } from "@/data/tools";

export function CategoriesSection() {
  return (
    <section className="border-y border-border/60 bg-secondary/20">
      <div className="container py-20">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <h2 className="text-balance text-3xl font-bold tracking-tight md:text-4xl">
            Every PDF workflow, in one place
          </h2>
          <p className="mt-3 text-muted-foreground">
            Optimize, organize, convert, edit, secure, and OCR — all under one roof, all running locally for privacy.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((c, i) => {
            const meta = categoryMeta[c];
            const items = getToolsByCategory(c);
            return (
              <motion.div
                key={c}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <Link
                  href={`/categories/${c}`}
                  className="group relative block h-full overflow-hidden rounded-3xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${meta.gradient}`} />
                  <h3 className="text-xl font-bold">{meta.label}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{meta.description}</p>
                  <ul className="mt-5 space-y-1.5">
                    {items.slice(0, 4).map((t) => (
                      <li key={t.slug} className="flex items-center gap-2 text-sm text-muted-foreground transition-colors group-hover:text-foreground">
                        <t.icon className="h-3.5 w-3.5" /> {t.name}
                      </li>
                    ))}
                    {items.length > 4 && (
                      <li className="text-xs text-muted-foreground">+ {items.length - 4} more</li>
                    )}
                  </ul>
                  <div className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-primary">
                    Browse {meta.label} <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
