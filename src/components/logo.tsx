import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ className, withText = true }: { className?: string; withText?: boolean }) {
  return (
    <Link href="/" className={cn("flex items-center gap-2 font-semibold", className)} aria-label="GoluPDF home">
      <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 via-violet-600 to-fuchsia-500 text-white shadow-lg shadow-violet-600/30">
        <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden>
          <path d="M7 3h7l5 5v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
          <path d="M14 3v5h5" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
          <path d="M9 13h6M9 17h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
        <span className="absolute -inset-0.5 -z-10 rounded-xl bg-gradient-to-br from-indigo-500/40 to-fuchsia-500/40 blur-md" />
      </span>
      {withText && (
        <span className="text-lg tracking-tight">
          Golu<span className="gradient-text">PDF</span>
        </span>
      )}
    </Link>
  );
}
