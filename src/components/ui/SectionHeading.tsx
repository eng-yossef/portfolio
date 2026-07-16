"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useAnimations";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  id?: string;
  className?: string;
  align?: "left" | "center";
}

export default function SectionHeading({
  title,
  subtitle,
  id,
  className,
  align = "left",
}: SectionHeadingProps) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, y: reducedMotion ? 0 : 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={cn(
        "mb-12 lg:mb-16",
        align === "center" && "text-center",
        className
      )}
    >
      <div className={cn("flex items-center gap-3 mb-4", align === "center" && "justify-center")}>
        <div className="h-px w-8 bg-gradient-to-r from-[var(--color-accent-primary)] to-transparent" aria-hidden="true" />
        <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[var(--color-accent-primary)]">
          {subtitle || title}
        </span>
        <div className="h-px w-8 bg-gradient-to-l from-[var(--color-accent-primary)] to-transparent" aria-hidden="true" />
      </div>
      <h2
        id={id}
        className={cn(
          "text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight",
          align === "center" && "mx-auto"
        )}
      >
        {title}
      </h2>
    </motion.div>
  );
}
