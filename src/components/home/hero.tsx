"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Search, ShieldCheck, Zap, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { tools } from "@/data/tools";
import { useRouter } from "next/navigation";

export function Hero() {
  const router = useRouter();
  const [q, setQ] = React.useState("");
  const [hint, setHint] = React.useState<typeof tools>([]);

  React.useEffect(() => {
    if (!q.trim()) return setHint([]);
    const lc = q.toLowerCase();
    setHint(
      tools
        .filter(
          (t) =>
            t.name.toLowerCase().includes(lc) ||
            t.keywords.some((k) => k.includes(lc)) ||
            t.tagline.toLowerCase().includes(lc)
        )
        .slice(0, 5)
    );
  }, [q]);

  return (
    <section className="relative overflow-hidden">
      <div className="grid-bg pointer-events-none absolute inset-0 -z-10 opacity-70" aria-hidden />
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[600px] bg-gradient-radial from-primary/15 via-transparent to-transparent" aria-hidden />
      <div className="container pb-20 pt-16 md:pt-24">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-4xl text-center"
        >
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-background/60 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur-md hover:border-primary/40"
          >
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            Now with AI summaries · Read what's new
            <ArrowRight className="h-3 w-3" />
          </Link>

          <h1 className="mt-6 text-balance text-4xl font-bold tracking-tight md:text-6xl lg:text-7xl">
            The PDF toolkit that
            <br />
            <span className="gradient-text">just works.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-balance text-base text-muted-foreground md:text-lg">
            Compress, merge, split, convert, and edit PDFs with a premium toolkit built for speed and privacy.
            Everything runs in your browser — your files never leave your device.
          </p>

          {/* AI-style search bar */}
          <div className="relative mx-auto mt-10 max-w-2xl">
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-indigo-500/40 via-violet-500/40 to-fuchsia-500/40 opacity-50 blur-xl" />
            <div className="glass-strong relative flex items-center gap-2 rounded-2xl p-2">
              <Search className="ml-3 h-5 w-5 shrink-0 text-muted-foreground" />
              <Input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && hint[0]) router.push(`/tools/${hint[0].slug}`);
                }}
                placeholder='Try "compress pdf to 100kb" or "merge pdf"…'
                className="h-12 border-0 bg-transparent text-base shadow-none focus-visible:ring-0"
              />
              <Button asChild size="lg" variant="gradient" className="h-12 shrink-0">
                <Link href="/tools">Explore tools</Link>
              </Button>
            </div>
            {hint.length > 0 && (
              <div className="absolute left-0 right-0 top-full z-30 mt-2 rounded-2xl border border-border bg-popover p-2 shadow-2xl">
                {hint.map((h) => (
                  <Link
                    key={h.slug}
                    href={`/tools/${h.slug}`}
                    className="flex items-center gap-3 rounded-lg px-3 py-2 hover:bg-accent"
                  >
                    <span className={`grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br ${h.color} text-white`}>
                      <h.icon className="h-4 w-4" />
                    </span>
                    <div className="text-left">
                      <div className="text-sm font-medium">{h.name}</div>
                      <div className="text-xs text-muted-foreground">{h.tagline}</div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-emerald-500" /> 100% Private</span>
            <span className="inline-flex items-center gap-1.5"><Zap className="h-4 w-4 text-amber-500" /> Lightning Fast</span>
            <span className="inline-flex items-center gap-1.5"><FileText className="h-4 w-4 text-indigo-500" /> 30+ Tools</span>
          </div>
        </motion.div>

        {/* Floating preview cards */}
        <div className="relative mx-auto mt-16 hidden max-w-5xl md:block">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="glass-strong relative mx-auto rounded-3xl p-2 shadow-2xl shadow-violet-600/10"
          >
            <div className="rounded-2xl border border-border/60 bg-background/40 p-8">
              <div className="grid gap-4 md:grid-cols-3">
                {tools.slice(0, 3).map((t, i) => (
                  <motion.div
                    key={t.slug}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + i * 0.1 }}
                    className="group rounded-2xl border border-border/60 bg-card p-5 transition-all hover:-translate-y-1 hover:shadow-xl"
                  >
                    <div className={`mb-4 grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br ${t.color} text-white shadow-lg`}>
                      <t.icon className="h-5 w-5" />
                    </div>
                    <div className="text-sm font-semibold">{t.name}</div>
                    <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{t.tagline}</p>
                  </motion.div>
                ))}
              </div>
            </div>
            <div className="absolute -bottom-3 left-1/2 h-6 w-2/3 -translate-x-1/2 rounded-full bg-gradient-to-r from-indigo-500/30 to-fuchsia-500/30 blur-2xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
