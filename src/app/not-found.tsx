import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="container flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <div className="text-7xl font-extrabold gradient-text">404</div>
      <h1 className="mt-4 text-2xl font-bold">Page not found</h1>
      <p className="mt-2 max-w-sm text-muted-foreground">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <div className="mt-6 flex gap-2">
        <Button asChild variant="gradient"><Link href="/">Go home</Link></Button>
        <Button asChild variant="outline"><Link href="/tools">Browse tools</Link></Button>
      </div>
    </div>
  );
}
