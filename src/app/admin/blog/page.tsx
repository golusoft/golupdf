import Link from "next/link";
import { posts } from "@/data/blog";

export default function AdminBlogPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Blog</h1>
          <p className="mt-1 text-sm text-muted-foreground">Manage published posts and drafts.</p>
        </div>
      </div>
      <div className="rounded-2xl border border-border bg-card">
        <div className="grid grid-cols-12 border-b border-border px-5 py-3 text-xs font-semibold uppercase text-muted-foreground">
          <div className="col-span-6">Title</div>
          <div className="col-span-2">Category</div>
          <div className="col-span-2 text-right">Reading</div>
          <div className="col-span-2 text-right">Published</div>
        </div>
        <div className="divide-y divide-border">
          {posts.map((p) => (
            <div key={p.slug} className="grid grid-cols-12 items-center px-5 py-3 text-sm">
              <div className="col-span-6"><Link href={`/blog/${p.slug}`} className="font-medium hover:text-primary line-clamp-1">{p.title}</Link></div>
              <div className="col-span-2 text-xs text-muted-foreground">{p.category}</div>
              <div className="col-span-2 text-right text-xs">{p.readingTime} min</div>
              <div className="col-span-2 text-right text-xs">{new Date(p.publishedAt).toLocaleDateString()}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
