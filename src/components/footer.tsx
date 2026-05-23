import Link from "next/link";
import { Github, Twitter, Mail } from "lucide-react";
import { Logo } from "@/components/logo";
import { tools, categories, categoryMeta, getToolsByCategory } from "@/data/tools";
import { siteConfig } from "@/lib/site";

export function Footer() {
  const featured = tools.filter((t) => t.featured).slice(0, 6);
  return (
    <footer className="border-t border-border/60 bg-secondary/20">
      <div className="container py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-4">
            <Logo />
            <p className="text-sm text-muted-foreground max-w-sm">
              {siteConfig.description}
            </p>
            <div className="flex items-center gap-2">
              <Link href={siteConfig.links.twitter} className="rounded-lg border border-border p-2 hover:bg-accent" aria-label="Twitter">
                <Twitter className="h-4 w-4" />
              </Link>
              <Link href={siteConfig.links.github} className="rounded-lg border border-border p-2 hover:bg-accent" aria-label="GitHub">
                <Github className="h-4 w-4" />
              </Link>
              <Link href={`mailto:${siteConfig.email}`} className="rounded-lg border border-border p-2 hover:bg-accent" aria-label="Email">
                <Mail className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="mb-3 text-sm font-semibold">Featured Tools</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {featured.map((t) => (
                <li key={t.slug}>
                  <Link href={`/tools/${t.slug}`} className="hover:text-foreground">{t.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="mb-3 text-sm font-semibold">Categories</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {categories.map((c) => (
                <li key={c}>
                  <Link href={`/categories/${c}`} className="hover:text-foreground">
                    {categoryMeta[c].label} <span className="opacity-60">({getToolsByCategory(c).length})</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="mb-3 text-sm font-semibold">Resources</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/blog" className="hover:text-foreground">Blog</Link></li>
              <li><Link href="/tutorials" className="hover:text-foreground">Tutorials</Link></li>
              <li><Link href="/sitemap.xml" className="hover:text-foreground">Sitemap</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="mb-3 text-sm font-semibold">Company</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/about" className="hover:text-foreground">About</Link></li>
              <li><Link href="/contact" className="hover:text-foreground">Contact</Link></li>
              <li><Link href="/privacy" className="hover:text-foreground">Privacy</Link></li>
              <li><Link href="/terms" className="hover:text-foreground">Terms</Link></li>
              <li><Link href="/disclaimer" className="hover:text-foreground">Disclaimer</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border/60 pt-6 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            Built with Next.js, ShadCN & pdf-lib. 100% private — files never leave your browser.
          </p>
        </div>
      </div>
    </footer>
  );
}
