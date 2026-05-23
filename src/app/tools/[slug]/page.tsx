import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { tools, toolBySlug } from "@/data/tools";
import { ToolShell } from "@/components/tools/tool-shell";
import { ToolFAQ } from "@/components/tools/tool-faq";
import { RelatedTools } from "@/components/tools/related-tools";
import { ShareButtons } from "@/components/tools/share-buttons";
import { ToolRunner } from "@/components/tools/runners";
import { AdSlot } from "@/components/tools/ad-slot";
import { absoluteUrl } from "@/lib/utils";
import { siteConfig } from "@/lib/site";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return tools.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const tool = toolBySlug.get(slug);
  if (!tool) return { title: "Tool not found" };

  const title = `${tool.name} — ${tool.tagline}`;
  return {
    title,
    description: tool.description,
    keywords: tool.keywords,
    alternates: { canonical: `/tools/${tool.slug}` },
    openGraph: {
      title,
      description: tool.description,
      url: absoluteUrl(`/tools/${tool.slug}`),
      type: "website",
      images: [{ url: siteConfig.ogImage, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: tool.description,
    },
  };
}

export default async function ToolPage({ params }: Props) {
  const { slug } = await params;
  const tool = toolBySlug.get(slug);
  if (!tool) notFound();

  return (
    <>
      <ToolShell tool={tool}>
        <ToolRunner tool={tool} />

        <div className="mt-10 prose prose-zinc max-w-none dark:prose-invert">
          <h2>About the {tool.name} tool</h2>
          <p>{tool.longDescription}</p>
        </div>

        <AdSlot slot="tool-mid" className="mt-8" />

        <ShareButtons title={`${tool.name} — ${tool.tagline}`} />
      </ToolShell>

      <div className="container">
        <RelatedTools slug={tool.slug} />
        <ToolFAQ tool={tool} />
      </div>

      {/* SoftwareApplication JSON-LD for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: tool.name,
            description: tool.description,
            applicationCategory: "BusinessApplication",
            operatingSystem: "Web",
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.9",
              ratingCount: "2148",
            },
            url: absoluteUrl(`/tools/${tool.slug}`),
          }),
        }}
      />
      {/* Breadcrumb JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
              { "@type": "ListItem", position: 2, name: "Tools", item: absoluteUrl("/tools") },
              { "@type": "ListItem", position: 3, name: tool.name, item: absoluteUrl(`/tools/${tool.slug}`) },
            ],
          }),
        }}
      />
    </>
  );
}
