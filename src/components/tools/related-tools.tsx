import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getRelated } from "@/data/tools";

export function RelatedTools({ slug }: { slug: string }) {
  const related = getRelated(slug);
  if (!related.length) return null;
  return (
    <section className="mt-16">
      <h2 className="text-2xl font-bold tracking-tight">Related tools</h2>
      <p className="mt-1 text-sm text-muted-foreground">Pair the {related[0].name} tool with these complementary utilities.</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {related.map((t) => (
          <Link
            key={t.slug}
            href={`/tools/${t.slug}`}
            className="group rounded-2xl border border-border bg-card p-5 transition-all hover:-translate-y-1 hover:shadow-lg"
          >
            <div className={`mb-3 grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br ${t.color} text-white`}>
              <t.icon className="h-4 w-4" />
            </div>
            <h3 className="text-sm font-semibold">{t.name}</h3>
            <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{t.tagline}</p>
            <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">
              Open <ArrowRight className="h-3 w-3" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
