"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useReducedMotion } from "@/hooks/useAnimations";
import SectionHeading from "@/components/ui/SectionHeading";
import Badge from "@/components/ui/Badge";
import MagneticButton from "@/components/ui/MagneticButton";
import { PROJECTS, type ProjectCategory, type Project } from "@/lib/data";
import {
  ExternalLink,
  ChevronRight,
  X,
  AlertTriangle,
  Lightbulb,
  Layers,
  BarChart3,
} from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";

const categories: { label: string; value: ProjectCategory | "all" }[] = [
  { label: "All", value: "all" },
  { label: "AI / ML", value: "ai" },
  { label: "Full-Stack", value: "fullstack" },
  { label: "Desktop", value: "desktop" },
  { label: "Web", value: "web" },
];

const GRADIENT_MAP: Record<string, string> = {
  sails: "from-indigo-500/20 via-purple-500/10 to-violet-500/20",
  "medical-cdss": "from-emerald-500/20 via-teal-500/10 to-cyan-500/20",
  marketpulse: "from-pink-500/20 via-rose-500/10 to-fuchsia-500/20",
  techxpress: "from-blue-500/20 via-indigo-500/10 to-sky-500/20",
  "distributed-ai": "from-amber-500/20 via-orange-500/10 to-yellow-500/20",
  "quran-pwa": "from-teal-500/20 via-emerald-500/10 to-green-500/20",
};

const ICON_MAP: Record<string, string> = {
  sails: "🎓",
  "medical-cdss": "🏥",
  marketpulse: "📈",
  techxpress: "🛒",
  "distributed-ai": "🖥️",
  "quran-pwa": "📱",
};

function ProjectModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const modalRef = useRef<HTMLDivElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    previousFocus.current = document.activeElement as HTMLElement;
    const modal = modalRef.current;
    if (modal) {
      const focusable = modal.querySelector<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      focusable?.focus();
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key === "Tab" && modal) {
        const focusable = modal.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
      previousFocus.current?.focus();
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 lg:p-8"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" aria-hidden="true" />
      <motion.div
        ref={modalRef}
        initial={{ opacity: 0, scale: 0.96, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 16 }}
        transition={{ duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="relative w-full max-w-3xl max-h-[85vh] min-h-0 overflow-y-auto rounded-2xl bg-[var(--color-bg-secondary)] border border-[var(--color-border-subtle)] p-6 lg:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-11 h-11 rounded-xl bg-[var(--color-bg-card)] flex items-center justify-center text-[var(--color-text-secondary)] hover:text-white transition-colors"
          aria-label="Close project details"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="mb-6">
          <Badge variant="accent" className="mb-3">
            {project.category.toUpperCase()}
          </Badge>
          <h2 id="modal-title" className="text-2xl lg:text-3xl font-bold mb-2">
            {project.title}
          </h2>
          <p className="text-sm text-[var(--color-accent-primary)]">
            {project.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          {project.metrics.map((m) => (
            <div
              key={m.label}
              className="text-center p-3 rounded-xl bg-[var(--color-bg-tertiary)] border border-[var(--color-border-subtle)]"
            >
              <div className="text-lg font-bold text-gradient">{m.value}</div>
              <div className="text-xs text-[var(--color-text-muted)]">
                {m.label}
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-5 text-sm">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <AlertTriangle className="w-4 h-4 text-[var(--color-warning)]" aria-hidden="true" />
              <h3 className="font-semibold">Business Problem</h3>
            </div>
            <p className="text-[var(--color-text-secondary)] leading-relaxed">
              {project.businessProblem}
            </p>
          </div>
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Lightbulb className="w-4 h-4 text-[var(--color-success)]" aria-hidden="true" />
              <h3 className="font-semibold">Solution</h3>
            </div>
            <p className="text-[var(--color-text-secondary)] leading-relaxed">
              {project.solution}
            </p>
          </div>
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Layers className="w-4 h-4 text-[var(--color-accent-primary)]" aria-hidden="true" />
              <h3 className="font-semibold">Architecture</h3>
            </div>
            <p className="text-[var(--color-text-secondary)] leading-relaxed">
              {project.architecture}
            </p>
          </div>
          <div>
            <div className="flex items-center gap-2 mb-2">
              <BarChart3 className="w-4 h-4 text-[var(--color-accent-secondary)]" aria-hidden="true" />
              <h3 className="font-semibold">Key Challenges</h3>
            </div>
            <ul className="space-y-1.5">
              {project.challenges.map((c, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2 text-[var(--color-text-secondary)]"
                >
                  <ChevronRight className="w-3 h-3 mt-1.5 text-[var(--color-accent-primary)] flex-shrink-0" aria-hidden="true" />
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 mt-8 pt-6 border-t border-[var(--color-border-subtle)]">
          {project.github && (
            <MagneticButton variant="secondary" size="sm" href={project.github}>
              <GithubIcon className="w-4 h-4" />
              Source Code
            </MagneticButton>
          )}
          {project.liveDemo && (
            <MagneticButton variant="primary" size="sm" href={project.liveDemo}>
              <ExternalLink className="w-4 h-4" />
              Live Demo
            </MagneticButton>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

function ProjectCard({
  project,
  onClick,
  index,
}: {
  project: Project;
  onClick: () => void;
  index: number;
}) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: 0.5,
        delay: index * 0.06,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      className="group"
    >
      <button
        onClick={onClick}
        className="w-full text-left rounded-2xl bg-[var(--color-bg-card)] border border-[var(--color-border-subtle)] hover:border-[var(--color-border-hover)] transition-all duration-300 hover:shadow-lg hover:shadow-[var(--color-accent-glow)] overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent-primary)]"
      >
        {/* Visual card header — unique gradient per project */}
        <div
          className={`aspect-[16/9] bg-gradient-to-br ${
            GRADIENT_MAP[project.id] || "from-gray-500/20 to-gray-600/10"
          } relative overflow-hidden`}
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-5xl" aria-hidden="true">
              {ICON_MAP[project.id] || "💻"}
            </span>
          </div>
          {/* Noise texture overlay */}
          <div className="noise absolute inset-0" />
          {/* Hover overlay */}
          <div className="absolute inset-0 bg-[var(--color-bg-primary)]/0 group-hover:bg-[var(--color-bg-primary)]/40 transition-all duration-300 flex items-center justify-center">
            <span className="text-sm font-medium text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-2 group-hover:translate-y-0">
              View Case Study
            </span>
          </div>
        </div>

        <div className="p-5 lg:p-6">
          <div className="flex items-center gap-2 mb-3">
            {project.featured && <Badge variant="glow">Featured</Badge>}
            <Badge variant="subtle">{project.category.toUpperCase()}</Badge>
          </div>

          <h3 className="text-lg font-bold mb-1 group-hover:text-[var(--color-accent-primary)] transition-colors">
            {project.title}
          </h3>
          <p className="text-xs text-[var(--color-accent-primary)] mb-2 font-medium">
            {project.subtitle}
          </p>
          <p className="text-sm text-[var(--color-text-tertiary)] leading-relaxed line-clamp-2 mb-4">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-1.5">
            {project.techStack.slice(0, 5).map((tech) => (
              <Badge key={tech} variant="subtle">
                {tech}
              </Badge>
            ))}
            {project.techStack.length > 5 && (
              <Badge variant="subtle">+{project.techStack.length - 5}</Badge>
            )}
          </div>
        </div>
      </button>
    </motion.article>
  );
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory | "all">(
    "all"
  );
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filtered =
    activeCategory === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="relative py-24 lg:py-32" aria-labelledby="projects-heading">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeading title="Projects" id="projects-heading" />

        {/* Category filter */}
        <div className="flex flex-wrap gap-2 mb-12" role="tablist" aria-label="Filter projects by category">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActiveCategory(cat.value)}
              role="tab"
              aria-selected={activeCategory === cat.value}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                activeCategory === cat.value
                  ? "bg-[var(--color-accent-primary)] text-[var(--color-bg-primary)] shadow-lg shadow-[var(--color-accent-glow)]"
                  : "bg-[var(--color-bg-card)] text-[var(--color-text-secondary)] border border-[var(--color-border-subtle)] hover:border-[var(--color-border-hover)]"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3, delay: i * 0.04 }}
              >
                <ProjectCard
                  project={project}
                  onClick={() => setSelectedProject(project)}
                  index={i}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
