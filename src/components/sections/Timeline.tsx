"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useAnimations";
import SectionHeading from "@/components/ui/SectionHeading";
import { TIMELINE } from "@/lib/data";
import { Trophy, BookOpen, Briefcase } from "lucide-react";

const typeIcons: Record<string, React.ElementType> = {
  work: Briefcase,
  achievement: Trophy,
  education: BookOpen,
};

const typeColors: Record<string, string> = {
  work: "#818cf8",
  achievement: "#fbbf24",
  education: "#34d399",
};

export default function Timeline() {
  const reducedMotion = useReducedMotion();

  return (
    <section className="relative py-24 lg:py-32" aria-labelledby="timeline-heading">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeading
          title="My Journey"
          id="timeline-heading"
          align="center"
          subtitle="Timeline"
        />

        <div className="relative max-w-3xl mx-auto">
          <div
            className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[var(--color-accent-primary)] via-[var(--color-border-subtle)] to-transparent"
            aria-hidden="true"
          />

          {TIMELINE.map((item, i) => {
            const Icon = typeIcons[item.type] || Briefcase;
            const isLeft = i % 2 === 0;

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: reducedMotion ? 0 : isLeft ? -24 : 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
                className={`relative flex items-start gap-6 mb-8 md:mb-12 ${
                  isLeft ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                <div className="hidden md:block md:w-1/2" />

                <div
                  className="relative z-10 w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 border"
                  style={{
                    backgroundColor: `${typeColors[item.type]}15`,
                    borderColor: `${typeColors[item.type]}30`,
                  }}
                >
                  <Icon
                    className="w-5 h-5"
                    style={{ color: typeColors[item.type] }}
                    aria-hidden="true"
                  />
                </div>

                <div className="flex-1 pb-2">
                  <div className="rounded-xl p-4 lg:p-5 bg-[var(--color-bg-card)] border border-[var(--color-border-subtle)] hover:border-[var(--color-border-hover)] transition-all duration-300">
                    <span
                      className="text-xs font-[family-name:var(--font-mono)] font-bold"
                      style={{ color: typeColors[item.type] }}
                    >
                      {item.year}
                    </span>
                    <h3 className="text-base font-bold mt-1">{item.title}</h3>
                    <p className="text-sm text-[var(--color-text-tertiary)] leading-relaxed mt-1">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
