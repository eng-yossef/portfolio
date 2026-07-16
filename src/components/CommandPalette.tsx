"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useReducedMotion } from "@/hooks/useAnimations";
import { NAV_LINKS } from "@/lib/data";
import { Search, Command, ArrowRight, X } from "lucide-react";

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const reducedMotion = useReducedMotion();

  const toggle = useCallback(() => setOpen((p) => !p), []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        toggle();
      }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [toggle]);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery("");
    }
  }, [open]);

  const filtered = NAV_LINKS.filter((link) =>
    link.label.toLowerCase().includes(query.toLowerCase())
  );

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
    }
  };

  return (
    <>
      <button
        onClick={toggle}
        className="fixed bottom-6 right-6 z-50 w-12 h-12 rounded-xl glass flex items-center justify-center text-[var(--color-text-secondary)] hover:text-[var(--color-accent-primary)] transition-colors group"
        aria-label="Open command palette (Ctrl+K)"
      >
        <Command className="w-5 h-5" aria-hidden="true" />
        <span className="absolute -top-8 right-0 px-2 py-1 rounded-lg bg-[var(--color-bg-tertiary)] border border-[var(--color-border-subtle)] text-[10px] text-[var(--color-text-muted)] whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          Ctrl+K
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[150] flex items-start justify-center pt-[20vh]"
            onClick={() => setOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
          >
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" aria-hidden="true" />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: -8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -8 }}
              transition={{ duration: 0.15 }}
              className="relative w-full max-w-lg mx-4 rounded-2xl bg-[var(--color-bg-secondary)] border border-[var(--color-border-subtle)] shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3 px-4 py-3 border-b border-[var(--color-border-subtle)]">
                <Search className="w-4 h-4 text-[var(--color-text-muted)]" aria-hidden="true" />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="flex-1 bg-transparent text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] outline-none"
                  placeholder="Search sections..."
                  role="combobox"
                  aria-expanded={open}
                  aria-controls="command-results"
                />
                <button
                  onClick={() => setOpen(false)}
                  className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-[var(--color-bg-card)] transition-colors"
                  aria-label="Close command palette"
                >
                  <X className="w-4 h-4 text-[var(--color-text-muted)]" />
                </button>
              </div>

              <div
                id="command-results"
                role="listbox"
                aria-label="Navigation sections"
                className="p-2 max-h-[300px] overflow-y-auto"
              >
                {filtered.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    role="option"
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-card)] hover:text-[var(--color-text-primary)] transition-colors"
                  >
                    <ArrowRight className="w-4 h-4 text-[var(--color-accent-primary)]" aria-hidden="true" />
                    {link.label}
                  </a>
                ))}
                {filtered.length === 0 && (
                  <p className="text-center text-sm text-[var(--color-text-muted)] py-6">
                    No results found
                  </p>
                )}
              </div>

              <div className="px-4 py-2.5 border-t border-[var(--color-border-subtle)] flex items-center gap-4 text-[10px] text-[var(--color-text-muted)]">
                <span>Enter Navigate</span>
                <span>Esc Close</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
