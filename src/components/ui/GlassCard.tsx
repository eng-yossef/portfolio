"use client";

import { cn } from "@/lib/utils";
import { motion, type Variants } from "framer-motion";
import { useReducedMotion } from "@/hooks/useAnimations";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  delay?: number;
}

const variants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      delay,
      ease: [0.25, 0.46, 0.45, 0.94] as const,
    },
  }),
};

export default function GlassCard({
  children,
  className,
  hover = true,
  delay = 0,
}: GlassCardProps) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return (
      <div
        className={cn(
          "relative rounded-2xl p-6 lg:p-8",
          "bg-[var(--color-bg-card)] border border-[var(--color-border-subtle)]",
          "backdrop-blur-xl",
          className
        )}
      >
        {children}
      </div>
    );
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
      custom={delay}
      variants={variants}
      whileHover={
        hover
          ? { y: -3, transition: { duration: 0.25 } }
          : undefined
      }
      className={cn(
        "relative rounded-2xl p-6 lg:p-8",
        "bg-[var(--color-bg-card)] border border-[var(--color-border-subtle)]",
        "backdrop-blur-xl",
        "transition-all duration-300",
        hover &&
          "hover:bg-[var(--color-bg-card-hover)] hover:border-[var(--color-border-hover)] hover:shadow-lg hover:shadow-[var(--color-accent-glow)]",
        className
      )}
    >
      {children}
    </motion.div>
  );
}
