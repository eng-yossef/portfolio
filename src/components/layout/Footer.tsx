"use client";

import { SITE_CONFIG } from "@/lib/data";
import { Mail, ArrowUp } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-[var(--color-border-subtle)] bg-[var(--color-bg-secondary)]" role="contentinfo">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <h2 className="text-lg font-bold mb-2">
              <span className="text-gradient">YK</span>
              <span className="text-[var(--color-text-tertiary)] font-light">
                .dev
              </span>
            </h2>
            <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed max-w-sm">
              Full-Stack .NET & AI Systems Engineer building production-ready
              AI systems that solve real business problems.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-text-tertiary)] mb-4">
              Navigation
            </h3>
            <nav aria-label="Footer navigation">
              <div className="grid grid-cols-2 gap-2">
                {[
                  { label: "About", href: "#about" },
                  { label: "Projects", href: "#projects" },
                  { label: "Skills", href: "#skills" },
                  { label: "Achievements", href: "#achievements" },
                  { label: "Contact", href: "#contact" },
                ].map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-accent-primary)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent-primary)]"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </nav>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-text-tertiary)] mb-4">
              Connect
            </h3>
            <div className="flex gap-3">
              {[
                {
                  icon: GithubIcon,
                  href: SITE_CONFIG.github,
                  label: "GitHub",
                },
                {
                  icon: LinkedinIcon,
                  href: SITE_CONFIG.linkedin,
                  label: "LinkedIn",
                },
                {
                  icon: Mail,
                  href: `mailto:${SITE_CONFIG.email}`,
                  label: "Email",
                },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("mailto") ? undefined : "_blank"}
                  rel={href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                  className="w-11 h-11 rounded-xl flex items-center justify-center bg-[var(--color-bg-card)] border border-[var(--color-border-subtle)] text-[var(--color-text-secondary)] hover:text-[var(--color-accent-primary)] hover:border-[var(--color-accent-primary)]/30 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent-primary)]"
                  aria-label={label}
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between pt-8 border-t border-[var(--color-border-subtle)]">
          <p className="text-xs text-[var(--color-text-muted)]">
            &copy; {new Date().getFullYear()} Youssef Khaled Abdou. All rights
            reserved.
          </p>
          <button
            onClick={scrollToTop}
            className="w-11 h-11 rounded-xl flex items-center justify-center bg-[var(--color-bg-card)] border border-[var(--color-border-subtle)] text-[var(--color-text-secondary)] hover:text-[var(--color-accent-primary)] hover:border-[var(--color-accent-primary)]/30 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent-primary)]"
            aria-label="Back to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
