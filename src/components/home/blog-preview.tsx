import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { posts } from "@/data/blog";

export function BlogPreview() {
  const latest = posts.slice(0, 3);
  return (
    <section className="container py-20">
      <div className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-balance text-3xl font-bold tracking-tight md:text-4xl">
            From the blog
          </h2>
          <p className="mt-2 max-w-xl text-muted-foreground">
            Tutorials, comparisons, and best practices for PDF workflows.
          </p>
        </div>
        <Link href="/blog" className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">
          All articles <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {latest.map((p) => (
          <Link
            key={p.slug}
            href={`/blog/${p.slug}`}
            className="group block overflow-hidden rounded-2xl border border-border bg-card transition-all hover:-translate-y-1 hover:shadow-xl"
          >
            <div className={`h-40 w-full bg-gradient-to-br ${p.gradient}`} />
            <div className="p-6">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span>{p.category}</span>
                <span>·</span>
                <span>{p.readingTime} min read</span>
              </div>
              <h3 className="mt-2 line-clamp-2 text-lg font-semibold transition-colors group-hover:text-primary">
                {p.title}
              </h3>
              <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{p.excerpt}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
