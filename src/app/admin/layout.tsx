"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, BarChart3, FileText, MessageSquare, Settings, Activity, Search, BookOpen } from "lucide-react";
import { Logo } from "@/components/logo";
import { LogoutButton } from "@/components/admin/logout-button";
import { cn } from "@/lib/utils";

const items = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/admin/tools", label: "Tool stats", icon: FileText },
  { href: "/admin/blog", label: "Blog", icon: BookOpen },
  { href: "/admin/seo", label: "SEO", icon: Search },
  { href: "/admin/uptime", label: "Uptime", icon: Activity },
  { href: "/admin/feedback", label: "Feedback", icon: MessageSquare },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  // Login page renders without the dashboard chrome.
  if (pathname === "/admin/login") return <>{children}</>;

  return (
    <div className="grid min-h-screen grid-cols-1 lg:grid-cols-[260px_1fr]">
      <aside className="hidden border-r border-border bg-secondary/40 lg:flex lg:flex-col">
        <div className="flex h-16 items-center px-6 border-b border-border">
          <Logo />
        </div>
        <nav className="flex-1 space-y-1 p-4">
          {items.map((i) => {
            const active = i.href === pathname || (i.href !== "/admin" && pathname.startsWith(i.href));
            return (
              <Link
                key={i.href}
                href={i.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  active ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:bg-accent hover:text-foreground"
                )}
              >
                <i.icon className="h-4 w-4" /> {i.label}
              </Link>
            );
          })}
        </nav>
        <div className="border-t border-border p-4">
          <LogoutButton />
        </div>
      </aside>
      <main className="bg-background">
        <div className="border-b border-border bg-secondary/20 lg:hidden">
          <div className="flex h-16 items-center justify-between px-4">
            <Logo />
            <LogoutButton compact />
          </div>
        </div>
        <div className="p-6 md:p-10">{children}</div>
      </main>
    </div>
  );
}
