import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { posts, postBySlug } from "@/data/blog";
import { renderMarkdown } from "@/lib/blog/render";
import { ReadingProgress } from "@/components/blog/reading-progress";
import { ShareButtons } from "@/components/tools/share-buttons";
import { absoluteUrl } from "@/lib/utils";
import { siteConfig } from "@/lib/site";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = postBySlug.get(slug);
  if (!post) return { title: "Post not found" };
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      url: absoluteUrl(`/blog/${post.slug}`),
      publishedTime: post.publishedAt,
      authors: [post.author.name],
      tags: post.tags,
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.excerpt },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = postBySlug.get(slug);
  if (!post) notFound();
  const { html, toc } = renderMarkdown(post.content);
  const related = posts.filter((p) => p.slug !== post.slug && p.category === post.category).slice(0, 3);

  return (
    <>
      <ReadingProgress />
      <article className="container py-10">
        <nav className="mb-4 flex items-center gap-1 text-xs text-muted-foreground">
          <Link href="/" className="hover:text-foreground">Home</Link>
          <ChevronRight className="h-3 w-3" />
          <Link href="/blog" className="hover:text-foreground">Blog</Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-foreground">{post.title}</span>
        </nav>

        <header className="mx-auto max-w-3xl">
          <div className="text-xs text-muted-foreground">
            {post.category} · {new Date(post.publishedAt).toLocaleDateString()} · {post.readingTime} min read
          </div>
          <h1 className="mt-2 text-balance text-3xl font-bold tracking-tight md:text-5xl">{post.title}</h1>
          <p className="mt-3 text-base text-muted-foreground md:text-lg">{post.excerpt}</p>
          <div className="mt-6 flex items-center gap-3 border-y border-border py-4">
            <div className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-indigo-500 to-fuchsia-500 text-sm font-bold text-white">
              {post.author.name.charAt(0)}
            </div>
            <div>
              <div className="text-sm font-semibold">{post.author.name}</div>
              <div className="text-xs text-muted-foreground">{post.author.role}</div>
            </div>
          </div>
        </header>

        <div className={`my-8 h-72 rounded-3xl bg-gradient-to-br ${post.gradient}`} />

        <div className="grid gap-10 lg:grid-cols-12">
          <aside className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-24 rounded-2xl border border-border bg-card p-5">
              <div className="text-xs font-semibold uppercase text-muted-foreground">Contents</div>
              <ul className="mt-3 space-y-1.5 text-sm">
                {toc.map((t) => (
                  <li key={t.id} style={{ marginLeft: (t.level - 2) * 8 }}>
                    <a href={`#${t.id}`} className="text-muted-foreground hover:text-foreground">{t.text}</a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          <div className="lg:col-span-9">
            <div
              className="prose prose-zinc max-w-none dark:prose-invert prose-headings:scroll-mt-24"
              dangerouslySetInnerHTML={{ __html: html }}
            />
            <ShareButtons title={post.title} />

            {related.length > 0 && (
              <div className="mt-12">
                <h2 className="text-2xl font-bold tracking-tight">Keep reading</h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-3">
                  {related.map((r) => (
                    <Link key={r.slug} href={`/blog/${r.slug}`} className="block rounded-2xl border border-border bg-card p-5 transition-all hover:-translate-y-1 hover:shadow-lg">
                      <div className="text-xs text-muted-foreground">{r.category}</div>
                      <div className="mt-1 line-clamp-2 text-sm font-semibold">{r.title}</div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </article>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: post.title,
            description: post.excerpt,
            datePublished: post.publishedAt,
            author: { "@type": "Person", name: post.author.name },
            publisher: {
              "@type": "Organization",
              name: siteConfig.name,
              logo: { "@type": "ImageObject", url: `${siteConfig.url}/icon.svg` },
            },
            mainEntityOfPage: absoluteUrl(`/blog/${post.slug}`),
          }),
        }}
      />
      {post.faqs && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: post.faqs.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            }),
          }}
        />
      )}
    </>
  );
}
