"use client";

import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  className?: string;
  variant?: "default" | "accent" | "subtle" | "glow";
}

export default function Badge({
  children,
  className,
  variant = "default",
}: BadgeProps) {
  const variants = {
    default:
      "bg-[var(--color-bg-tertiary)] text-[var(--color-text-secondary)] border-[var(--color-border-subtle)]",
    accent:
      "bg-[var(--color-accent-glow)] text-[var(--color-accent-tertiary)] border-[var(--color-accent-primary)]/20",
    subtle:
      "bg-white/5 text-[var(--color-text-secondary)] border-white/5",
    glow:
      "bg-[var(--color-accent-glow)] text-[var(--color-accent-primary)] border-[var(--color-accent-primary)]/30 shadow-[0_0_15px_-3px_var(--color-accent-glow)]",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
