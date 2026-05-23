import { Hero } from "@/components/home/hero";
import { TrendingTools } from "@/components/home/trending-tools";
import { CategoriesSection } from "@/components/home/categories-section";
import { Stats } from "@/components/home/stats";
import { Testimonials } from "@/components/home/testimonials";
import { FAQ } from "@/components/home/faq";
import { CTA } from "@/components/home/cta";
import { Newsletter } from "@/components/home/newsletter";
import { BlogPreview } from "@/components/home/blog-preview";
import { siteConfig } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrendingTools />
      <CategoriesSection />
      <Stats />
      <BlogPreview />
      <Testimonials />
      <FAQ />
      <CTA />
      <Newsletter />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            url: siteConfig.url,
            name: siteConfig.name,
            potentialAction: {
              "@type": "SearchAction",
              target: `${siteConfig.url}/tools?q={search_term_string}`,
              "query-input": "required name=search_term_string",
            },
          }),
        }}
      />
    </>
  );
}
