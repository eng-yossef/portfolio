"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useAnimations";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import { SITE_CONFIG } from "@/lib/data";
import {
  Code2,
  Brain,
  Server,
  Cloud,
  Zap,
  Target,
} from "lucide-react";

const highlights = [
  {
    icon: Brain,
    title: "AI Systems Architecture",
    description:
      "RAG pipelines, multi-agent orchestration with LangGraph, and LLM engineering — deployed to production, not demos.",
  },
  {
    icon: Server,
    title: "Backend Engineering",
    description:
      "ASP.NET Core, Entity Framework, microservices, and clean architecture patterns serving thousands of requests.",
  },
  {
    icon: Code2,
    title: "Full-Stack Development",
    description:
      "End-to-end: database design through API layers to responsive, accessible Angular and Blazor frontends.",
  },
  {
    icon: Cloud,
    title: "Cloud & DevOps",
    description:
      "Azure deployments, Docker containerization, CI/CD pipelines, and production infrastructure.",
  },
  {
    icon: Zap,
    title: "Performance",
    description:
      "Sub-200ms inference latency on RAG systems. Optimized query pipelines. Efficient resource utilization.",
  },
  {
    icon: Target,
    title: "Competition Winner",
    description:
      "1st Place Arab Olympiad for AI. 1st Place Orange Digital Center Hackathon. Building solutions that win.",
  },
];

export default function About() {
  const reducedMotion = useReducedMotion();

  return (
    <section id="about" className="relative py-24 lg:py-32" aria-labelledby="about-heading">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeading title="About" id="about-heading" />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
          <div className="lg:col-span-2">
            <GlassCard delay={0.1}>
              <div className="space-y-6">
                <div className="w-16 h-16 rounded-2xl overflow-hidden border border-[var(--color-border-subtle)]">
                  <img
                    src="/youssef-khaled-abdou.png"
                    alt=""
                    width={64}
                    height={64}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-1">
                    {SITE_CONFIG.name}
                  </h3>
                  <p className="text-sm text-[var(--color-accent-primary)] font-medium">
                    Software Engineer & AI Systems Architect
                  </p>
                  <p className="text-xs text-[var(--color-text-muted)] mt-1">
                    {SITE_CONFIG.location}
                  </p>
                </div>
                <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
                  I bridge cutting-edge AI research and production software. My
                  systems have been recognized at the highest level — 1st place
                  at the Arab Olympiad for AI — because I build for
                  reliability, scale, and real-world impact.
                </p>
                <div className="grid grid-cols-2 gap-3 pt-2">
                  {[
                    { label: "AI Projects Shipped", value: "6" },
                    { label: "Certifications", value: "7" },
                    { label: "Competition Wins", value: "2× 1st" },
                    { label: "Technologies", value: "25+" },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="text-center p-3 rounded-xl bg-[var(--color-bg-tertiary)] border border-[var(--color-border-subtle)]"
                    >
                      <div className="text-lg font-bold text-gradient">
                        {stat.value}
                      </div>
                      <div className="text-xs text-[var(--color-text-muted)] leading-tight">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </GlassCard>
          </div>

          <div className="lg:col-span-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {highlights.map((item, i) => (
                <GlassCard key={item.title} delay={0.1 + i * 0.08}>
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-xl bg-[var(--color-accent-glow)] flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-5 h-5 text-[var(--color-accent-primary)]" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold mb-1">
                        {item.title}
                      </h3>
                      <p className="text-xs text-[var(--color-text-tertiary)] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </GlassCard>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
