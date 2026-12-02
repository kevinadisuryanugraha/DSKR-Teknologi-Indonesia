import React from "react";
import { cn } from "@/lib/utils";

export function ShadcnBadge({
  children,
  variant = "default",
  className,
}: {
  children: React.ReactNode;
  variant?: "default" | "brand" | "outline" | "dark";
  className?: string;
}) {
  const variants = {
    default: "bg-secondary text-secondary-foreground border-transparent",
    brand: "bg-brand text-brand-foreground border-transparent font-semibold",
    outline: "bg-background text-foreground/75 border-hairline",
    dark: "bg-[#111111] text-white border-white/15",
  };

  return (
    <span
      data-slot="badge"
      className={cn(
        "inline-flex items-center gap-1.5 rounded border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider transition-colors",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}

export function ShadcnCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      data-slot="card"
      className={cn(
        "rounded-xl border border-hairline bg-card text-card-foreground",
        className
      )}
    >
      {children}
    </div>
  );
}
