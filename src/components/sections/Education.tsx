"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useAnimations";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import { TRAINING } from "@/lib/data";
import { BookOpen, Award } from "lucide-react";

export default function Education() {
  const reducedMotion = useReducedMotion();

  return (
    <section id="education" className="relative py-24 lg:py-32" aria-labelledby="education-heading">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeading
          title="Education & Training"
          id="education-heading"
          subtitle="Learning"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <GlassCard delay={0.1}>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[var(--color-accent-primary)] to-[var(--color-accent-secondary)] flex items-center justify-center flex-shrink-0">
                  <Award className="w-6 h-6 text-white" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-1">
                    Computer Engineering
                  </h3>
                  <p className="text-sm text-[var(--color-accent-primary)]">
                    Aswan University — Excellent Degree
                  </p>
                  <p className="text-xs text-[var(--color-text-muted)] mt-1">
                    Faculty of Engineering — Graduated June 2026
                  </p>
                  <p className="text-sm text-[var(--color-text-tertiary)] mt-3 leading-relaxed">
                    Graduated with Excellent Degree, demonstrating strong
                    foundations in computer science, software engineering, and
                    system design.
                  </p>
                </div>
              </div>
            </GlassCard>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-text-tertiary)] mb-4">
              Professional Training
            </h3>
            {TRAINING.map((item, i) => (
              <GlassCard key={i} delay={0.1 + i * 0.05}>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[var(--color-accent-glow)] flex items-center justify-center flex-shrink-0">
                    <BookOpen className="w-5 h-5 text-[var(--color-accent-primary)]" aria-hidden="true" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-semibold truncate">
                      {item.title}
                    </h4>
                    <p className="text-xs text-[var(--color-text-secondary)]">
                      {item.issuer}
                    </p>
                  </div>
                  <span className="text-xs text-[var(--color-text-muted)] font-[family-name:var(--font-mono)]">
                    {item.period}
                  </span>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
