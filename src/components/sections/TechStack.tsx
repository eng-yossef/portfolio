"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useAnimations";
import SectionHeading from "@/components/ui/SectionHeading";
import { SKILL_CATEGORIES } from "@/lib/data";
import { useState, useCallback } from "react";

const CATEGORY_COLORS: Record<string, string> = {
  programming: "#818cf8",
  backend: "#a78bfa",
  frontend: "#c4b5fd",
  ai: "#f472b6",
  databases: "#2dd4bf",
  cloud: "#fbbf24",
};

export default function TechStack() {
  const reducedMotion = useReducedMotion();
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const handleMouseEnter = useCallback((skill: string) => setHoveredSkill(skill), []);
  const handleMouseLeave = useCallback(() => setHoveredSkill(null), []);

  return (
    <section id="skills" className="relative py-24 lg:py-32" aria-labelledby="skills-heading">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeading title="Tech Stack" id="skills-heading" subtitle="Skills" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Object.entries(SKILL_CATEGORIES).map(
            ([key, category], catIndex) => (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: reducedMotion ? 0 : 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: catIndex * 0.08, duration: 0.5 }}
                className="rounded-2xl p-6 bg-[var(--color-bg-card)] border border-[var(--color-border-subtle)] hover:border-[var(--color-border-hover)] transition-all duration-300"
              >
                <div className="flex items-center gap-3 mb-5">
                  <div
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: CATEGORY_COLORS[key] }}
                    aria-hidden="true"
                  />
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-text-secondary)]">
                    {category.label}
                  </h3>
                  <div className="text-xs text-[var(--color-text-muted)] ml-auto">
                    {category.skills.length}
                  </div>
                </div>

                <ul className="flex flex-wrap gap-2" role="list">
                  {category.skills.map((skill, i) => (
                    <li key={skill}>
                      <motion.span
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{
                          delay: catIndex * 0.08 + i * 0.02,
                          duration: 0.25,
                        }}
                        onMouseEnter={() => handleMouseEnter(skill)}
                        onMouseLeave={handleMouseLeave}
                        className="inline-block px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 cursor-default"
                        style={{
                          backgroundColor:
                            hoveredSkill === skill
                              ? `${CATEGORY_COLORS[key]}18`
                              : "var(--color-bg-tertiary)",
                          color:
                            hoveredSkill === skill
                              ? CATEGORY_COLORS[key]
                              : "var(--color-text-secondary)",
                          borderColor:
                            hoveredSkill === skill
                              ? `${CATEGORY_COLORS[key]}40`
                              : "var(--color-border-subtle)",
                          borderWidth: 1,
                          borderStyle: "solid",
                        }}
                      >
                        {skill}
                      </motion.span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )
          )}
        </div>
      </div>
    </section>
  );
}
