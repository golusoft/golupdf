import type { Metadata } from "next";
import Link from "next/link";
import { posts, blogCategories } from "@/data/blog";

export const metadata: Metadata = {
  title: "Blog — Tutorials, Tips & PDF Best Practices",
  description: "Tutorials, comparisons, and best practices for working with PDFs.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <div className="container py-12 md:py-16">
      <div className="mx-auto max-w-3xl text-center">
        <h1 className="text-balance text-4xl font-bold tracking-tight md:text-5xl">The GoluPDF Blog</h1>
        <p className="mt-3 text-muted-foreground">
          Tutorials, deep dives, and PDF best practices — fresh every week.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {blogCategories.map((c) => (
            <span key={c} className="rounded-full border border-border bg-secondary/40 px-3 py-1 text-xs">{c}</span>
          ))}
        </div>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((p) => (
          <Link
            key={p.slug}
            href={`/blog/${p.slug}`}
            className="group block overflow-hidden rounded-2xl border border-border bg-card transition-all hover:-translate-y-1 hover:shadow-2xl"
          >
            <div className={`h-44 w-full bg-gradient-to-br ${p.gradient}`} />
            <div className="p-6">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span>{p.category}</span>
                <span>·</span>
                <time>{new Date(p.publishedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</time>
                <span>·</span>
                <span>{p.readingTime} min read</span>
              </div>
              <h2 className="mt-2 line-clamp-2 text-lg font-semibold transition-colors group-hover:text-primary">{p.title}</h2>
              <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">{p.excerpt}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {p.tags.slice(0, 3).map((t) => (
                  <span key={t} className="rounded-md bg-secondary px-2 py-0.5 text-[10px] uppercase tracking-wider text-muted-foreground">{t}</span>
                ))}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
