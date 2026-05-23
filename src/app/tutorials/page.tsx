import type { Metadata } from "next";
import Link from "next/link";
import { posts } from "@/data/blog";
import { tools } from "@/data/tools";

export const metadata: Metadata = {
  title: "PDF Tutorials & How-to Guides",
  description: "Step-by-step PDF tutorials — compress, merge, split, convert, sign, and more.",
  alternates: { canonical: "/tutorials" },
};

export default function TutorialsPage() {
  const tutorials = posts.filter((p) => p.category === "Tutorials");
  return (
    <div className="container py-12">
      <div className="mx-auto max-w-3xl text-center">
        <h1 className="text-balance text-4xl font-bold tracking-tight md:text-5xl">PDF Tutorials</h1>
        <p className="mt-3 text-muted-foreground">Practical, step-by-step guides for getting more done with PDFs.</p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {tutorials.map((t) => (
          <Link key={t.slug} href={`/blog/${t.slug}`} className="block rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:shadow-lg">
            <div className="text-xs text-muted-foreground">{t.readingTime} min · {t.category}</div>
            <h2 className="mt-1 text-base font-semibold">{t.title}</h2>
            <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">{t.excerpt}</p>
          </Link>
        ))}
      </div>

      <div className="mt-16">
        <h2 className="text-2xl font-bold tracking-tight">Tool how-tos</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tools.slice(0, 9).map((t) => (
            <Link key={t.slug} href={`/tools/${t.slug}#how-to`} className="rounded-2xl border border-border bg-card p-5 hover:-translate-y-0.5 hover:shadow-lg transition-all">
              <div className={`mb-3 grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br ${t.color} text-white`}>
                <t.icon className="h-4 w-4" />
              </div>
              <div className="text-sm font-semibold">How to use {t.name}</div>
              <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{t.tagline}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
