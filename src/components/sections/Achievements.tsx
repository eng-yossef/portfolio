"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useAnimations";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import { ACHIEVEMENTS } from "@/lib/data";
import { Trophy, GraduationCap, Globe } from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  trophy: Trophy,
  graduation: GraduationCap,
  globe: Globe,
};

export default function Achievements() {
  const reducedMotion = useReducedMotion();

  return (
    <section id="achievements" className="relative py-24 lg:py-32" aria-labelledby="achievements-heading">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeading
          title="Achievements"
          id="achievements-heading"
          subtitle="Recognition"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ACHIEVEMENTS.map((achievement, i) => {
            const Icon = iconMap[achievement.icon] || Trophy;
            return (
              <GlassCard key={i} delay={i * 0.08} className="text-center">
                <motion.div
                  whileHover={reducedMotion ? {} : { scale: 1.08, rotate: 4 }}
                  className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[var(--color-accent-primary)] to-[var(--color-accent-secondary)] flex items-center justify-center mx-auto mb-4"
                >
                  <Icon className="w-7 h-7 text-white" aria-hidden="true" />
                </motion.div>
                <h3 className="text-lg font-bold mb-1 text-gradient">
                  {achievement.title}
                </h3>
                <p className="text-sm text-[var(--color-text-secondary)] mb-2">
                  {achievement.description}
                </p>
                <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-[var(--color-accent-glow)] text-[var(--color-accent-primary)]">
                  {achievement.category}
                </span>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
