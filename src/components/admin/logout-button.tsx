"use client";

import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

export function LogoutButton({ compact = false }: { compact?: boolean }) {
  const router = useRouter();
  const logout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };
  return (
    <Button variant="outline" size={compact ? "sm" : "default"} onClick={logout} className="w-full">
      <LogOut className="h-4 w-4" /> {compact ? "" : "Sign out"}
    </Button>
  );
}
