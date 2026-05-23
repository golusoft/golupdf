"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CTA() {
  return (
    <section className="container py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 p-10 text-white md:p-16"
      >
        <div className="pointer-events-none absolute inset-0 bg-grid-pattern bg-[size:32px_32px] opacity-20" />
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
        <div className="relative max-w-2xl">
          <h2 className="text-balance text-3xl font-bold tracking-tight md:text-5xl">
            Start working with PDFs the smart way.
          </h2>
          <p className="mt-4 text-base text-white/80 md:text-lg">
            30+ tools, blazing fast, mobile-first. No sign-up required — open a tool and get to work.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="bg-white text-indigo-700 hover:bg-white/90">
              <Link href="/tools">
                Explore all tools <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white/30 bg-white/5 text-white hover:bg-white/10">
              <Link href="/blog">Read the blog</Link>
            </Button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
