import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { categories, categoryMeta, getToolsByCategory, type ToolCategory } from "@/data/tools";
import { ToolCard } from "@/components/tools/tool-card";

export function generateStaticParams() {
  return categories.map((c) => ({ category: c }));
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const { category } = await params;
  const meta = (categoryMeta as any)[category];
  if (!meta) return { title: "Category not found" };
  return {
    title: `${meta.label} PDF Tools`,
    description: meta.description,
    alternates: { canonical: `/categories/${category}` },
  };
}

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  if (!categories.includes(category as ToolCategory)) notFound();
  const cat = category as ToolCategory;
  const meta = categoryMeta[cat];
  const items = getToolsByCategory(cat);

  return (
    <div className="container py-12">
      <nav className="mb-4 flex items-center gap-1 text-xs text-muted-foreground">
        <Link href="/" className="hover:text-foreground">Home</Link>
        <ChevronRight className="h-3 w-3" />
        <Link href="/tools" className="hover:text-foreground">Tools</Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-foreground">{meta.label}</span>
      </nav>

      <div className="rounded-3xl border border-border bg-card p-8 md:p-12">
        <div className={`mb-4 inline-block rounded-full bg-gradient-to-r ${meta.gradient} px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white`}>
          {meta.label}
        </div>
        <h1 className="text-balance text-3xl font-bold tracking-tight md:text-5xl">
          {meta.label} PDF tools
        </h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">{meta.description}</p>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {items.map((t) => (
          <ToolCard key={t.slug} tool={t} />
        ))}
      </div>
    </div>
  );
}
