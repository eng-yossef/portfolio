"use client";

import { motion } from "framer-motion";
import { useTyping, useReducedMotion } from "@/hooks/useAnimations";
import { SITE_CONFIG } from "@/lib/data";
import {
  ArrowDown,
  Mail,
  Trophy,
  Download,
  Sparkles,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";
import MagneticButton from "@/components/ui/MagneticButton";

export default function Hero() {
  const reducedMotion = useReducedMotion();
  const { displayText: role1, isComplete: complete1 } = useTyping(
    "Full-Stack .NET Engineer",
    45,
    1000
  );
  const { displayText: role2 } = useTyping(
    "AI Systems Architect",
    45,
    complete1 ? 0 : 99999
  );

  const container = {
    hidden: {},
    show: {
      transition: { staggerChildren: 0.12, delayChildren: 0.4 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: reducedMotion ? 0 : 24 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] as const },
    },
  };

  const photoItem = {
    hidden: { opacity: 0, scale: 0.9 },
    show: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.8, delay: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as const },
    },
  };

  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      aria-label="Introduction"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full py-32">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-8 items-center">
          {/* Left: Text content */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="lg:col-span-3 max-w-2xl"
          >
            {/* Social proof badge */}
            <motion.div variants={item} className="mb-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-[var(--color-warning)]/20 bg-[var(--color-warning)]/5">
                <Trophy className="w-4 h-4 text-[var(--color-warning)]" aria-hidden="true" />
                <span className="text-sm font-medium text-[var(--color-warning)]">
                  1st Place — Arab Olympiad for AI
                </span>
              </div>
            </motion.div>

            {/* Name — SEO h1 */}
            <motion.h1
              variants={item}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] mb-6"
            >
              Youssef Khaled
              <br />
              <span className="text-gradient">Abdou</span>
            </motion.h1>

            <motion.div variants={item} className="mb-6">
              <p
                className="text-lg md:text-xl text-[var(--color-text-secondary)] font-[family-name:var(--font-mono)]"
                role="status"
                aria-label={complete1 ? role2 || role1 : role1}
              >
                {role1}
                {!complete1 && (
                  <span
                    className="inline-block w-[2px] h-5 bg-[var(--color-accent-primary)] ml-0.5 align-middle"
                    style={{ animation: "blink-caret 1s step-end infinite" }}
                    aria-hidden="true"
                  />
                )}
                {complete1 && (
                  <span className="text-[var(--color-text-tertiary)]">
                    {" // "}
                  </span>
                )}
                {complete1 && (
                  <>
                    {role2}
                    <span
                      className="inline-block w-[2px] h-5 bg-[var(--color-accent-primary)] ml-0.5 align-middle"
                      style={{ animation: "blink-caret 1s step-end infinite" }}
                      aria-hidden="true"
                    />
                  </>
                )}
              </p>
            </motion.div>

            <motion.p
              variants={item}
              className="text-base md:text-lg text-[var(--color-text-tertiary)] leading-relaxed max-w-2xl mb-10"
            >
              Building production-ready AI systems with{" "}
              <span className="text-[var(--color-text-secondary)] font-medium">
                Retrieval-Augmented Generation
              </span>
              ,{" "}
              <span className="text-[var(--color-text-secondary)] font-medium">
                Multi-Agent Architectures
              </span>
              , and{" "}
              <span className="text-[var(--color-text-secondary)] font-medium">
                Enterprise .NET
              </span>
              . I turn research into products that ship.
            </motion.p>

            <motion.div variants={item} className="flex flex-wrap gap-4 mb-10">
              <MagneticButton variant="primary" size="lg" href="#projects">
                <Sparkles className="w-4 h-4" />
                View Projects
              </MagneticButton>
              <MagneticButton variant="secondary" size="lg" href="#contact">
                <Mail className="w-4 h-4" />
                Get in Touch
              </MagneticButton>
              <MagneticButton variant="ghost" size="lg" href="/resume.pdf">
                <Download className="w-4 h-4" />
                Resume
              </MagneticButton>
            </motion.div>

            <motion.div variants={item} className="flex items-center gap-4">
              {[
                { icon: GithubIcon, href: SITE_CONFIG.github, label: "GitHub" },
                { icon: LinkedinIcon, href: SITE_CONFIG.linkedin, label: "LinkedIn" },
                { icon: Mail, href: `mailto:${SITE_CONFIG.email}`, label: "Email" },
              ].map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target={href.startsWith("mailto") ? undefined : "_blank"}
                  rel={
                    href.startsWith("mailto")
                      ? undefined
                      : "noopener noreferrer"
                  }
                  whileHover={reducedMotion ? {} : { y: -3 }}
                  className="w-11 h-11 rounded-xl flex items-center justify-center glass text-[var(--color-text-secondary)] hover:text-[var(--color-accent-primary)] hover:border-[var(--color-accent-primary)]/30 transition-all duration-300"
                  aria-label={label}
                >
                  <Icon className="w-5 h-5" />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: Profile photo */}
          <motion.div
            variants={photoItem}
            initial="hidden"
            animate="show"
            className="lg:col-span-2 flex justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Glow ring behind photo */}
              <div
                className="absolute inset-0 rounded-full bg-gradient-to-br from-[var(--color-accent-primary)] via-[var(--color-accent-secondary)] to-[var(--color-accent-tertiary)] opacity-20 blur-2xl scale-110"
                aria-hidden="true"
              />
              <div
                className="absolute -inset-1 rounded-full bg-gradient-to-br from-[var(--color-accent-primary)] to-[var(--color-accent-secondary)] opacity-30"
                aria-hidden="true"
              />
              <div className="relative w-56 h-56 sm:w-64 sm:h-64 lg:w-72 lg:h-72 xl:w-80 xl:h-80 rounded-full overflow-hidden border-2 border-[var(--color-border-subtle)]">
                <img
                  src="/youssef-khaled-abdou.png"
                  alt="Youssef Khaled Abdou — Full-Stack .NET & AI Systems Engineer"
                  width={320}
                  height={320}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              {/* Floating status badge */}
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.2, duration: 0.5 }}
                className="absolute -bottom-2 -left-4 sm:bottom-2 sm:left-0 px-4 py-2 rounded-xl glass border border-[var(--color-border-subtle)] flex items-center gap-2"
              >
                <div className="w-2 h-2 rounded-full bg-[var(--color-success)] animate-pulse" aria-hidden="true" />
                <span className="text-xs font-medium text-[var(--color-text-secondary)]">
                  Available for hire
                </span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        aria-hidden="true"
      >
        <motion.div
          animate={reducedMotion ? {} : { y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2 text-[var(--color-text-muted)]"
        >
          <span className="text-xs font-[family-name:var(--font-mono)] tracking-widest">
            SCROLL
          </span>
          <ArrowDown className="w-4 h-4" />
        </motion.div>
      </motion.div>

      {/* Ambient glow */}
      <div
        className="absolute top-1/4 right-10 w-72 h-72 rounded-full opacity-[0.04] bg-[var(--color-accent-primary)] blur-[100px] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-1/4 left-10 w-60 h-60 rounded-full opacity-[0.03] bg-[var(--color-accent-secondary)] blur-[80px] pointer-events-none"
        aria-hidden="true"
      />
    </section>
  );
}
