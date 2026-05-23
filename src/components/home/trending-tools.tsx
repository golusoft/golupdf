"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { TrendingUp, ArrowRight } from "lucide-react";
import { tools } from "@/data/tools";
import { Badge } from "@/components/ui/badge";

export function TrendingTools() {
  const trending = tools.filter((t) => t.trending);
  return (
    <section className="container py-20">
      <div className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Badge variant="gradient" className="mb-3 inline-flex items-center gap-1">
            <TrendingUp className="h-3 w-3" /> Trending
          </Badge>
          <h2 className="text-balance text-3xl font-bold tracking-tight md:text-4xl">
            Tools millions trust every day
          </h2>
          <p className="mt-2 max-w-2xl text-muted-foreground">
            Hand-picked PDF utilities that solve the most common workflows.
          </p>
        </div>
        <Link href="/tools" className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">
          View all 30+ tools <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {trending.map((t, i) => (
          <motion.div
            key={t.slug}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
          >
            <Link
              href={`/tools/${t.slug}`}
              className="group relative block h-full overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/5"
            >
              <div className={`mb-4 inline-grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br ${t.color} text-white shadow-lg`}>
                <t.icon className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-semibold">{t.name}</h3>
              <p className="mt-1.5 line-clamp-2 text-sm text-muted-foreground">{t.tagline}</p>
              <div className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">
                Open tool <ArrowRight className="h-3.5 w-3.5" />
              </div>
              <div className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity group-hover:opacity-100">
                <div className={`absolute -right-12 -top-12 h-40 w-40 rounded-full bg-gradient-to-br ${t.color} opacity-20 blur-3xl`} />
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
