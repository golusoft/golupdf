import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { Mail, MessageSquare, Github } from "lucide-react";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact GoluPDF",
  description: "Get in touch with the GoluPDF team — support, partnerships, or feedback.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="container py-12">
      <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-2">
        <div>
          <h1 className="text-balance text-4xl font-bold tracking-tight md:text-5xl">Contact us</h1>
          <p className="mt-3 text-muted-foreground">
            We read every message. Drop us a note about a bug, idea, or partnership.
          </p>
          <div className="mt-8 space-y-3">
            <div className="flex items-center gap-3 rounded-xl border border-border bg-card p-4">
              <Mail className="h-4 w-4 text-primary" />
              <a href={`mailto:${siteConfig.email}`} className="text-sm font-medium">{siteConfig.email}</a>
            </div>
            <div className="flex items-center gap-3 rounded-xl border border-border bg-card p-4">
              <MessageSquare className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium">Response time &lt; 24 hours</span>
            </div>
            <div className="flex items-center gap-3 rounded-xl border border-border bg-card p-4">
              <Github className="h-4 w-4 text-primary" />
              <a href={siteConfig.links.github} className="text-sm font-medium">Open an issue on GitHub</a>
            </div>
          </div>
        </div>

        <div>
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
