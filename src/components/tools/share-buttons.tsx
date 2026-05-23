"use client";

import { Twitter, Linkedin, Link2, Facebook } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export function ShareButtons({ title }: { title: string }) {
  const url = typeof window !== "undefined" ? window.location.href : "";

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      toast.success("Link copied!");
    } catch {
      toast.error("Couldn't copy");
    }
  };

  const open = (href: string) => window.open(href, "_blank", "noopener,noreferrer");

  return (
    <div className="mt-10 flex flex-wrap items-center gap-2 rounded-2xl border border-border bg-card p-4">
      <span className="text-xs font-medium text-muted-foreground">Share this tool</span>
      <Button size="sm" variant="outline" onClick={() => open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`)}>
        <Twitter className="h-4 w-4" /> Twitter
      </Button>
      <Button size="sm" variant="outline" onClick={() => open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`)}>
        <Linkedin className="h-4 w-4" /> LinkedIn
      </Button>
      <Button size="sm" variant="outline" onClick={() => open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`)}>
        <Facebook className="h-4 w-4" /> Facebook
      </Button>
      <Button size="sm" variant="outline" onClick={copy}>
        <Link2 className="h-4 w-4" /> Copy link
      </Button>
    </div>
  );
}
