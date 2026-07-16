"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useAnimations";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";

const lines = [
  { type: "comment" as const, text: "# Welcome to my terminal" },
  { type: "command" as const, text: "$ whoami" },
  { type: "output" as const, text: "Youssef Khaled Abdou" },
  { type: "command" as const, text: "$ cat /etc/motto" },
  { type: "output" as const, text: "Building scalable AI systems that solve real problems." },
  { type: "command" as const, text: "$ skills --list --top 10" },
  { type: "output" as const, text: "C# | Python | ASP.NET Core | Angular | RAG | LangChain | Docker | Azure | FastAPI | AI Agents" },
  { type: "command" as const, text: "$ awards --type gold" },
  { type: "output" as const, text: "1st Place — Arab Olympiad for AI" },
  { type: "output" as const, text: "1st Place — Orange Digital Center Hackathon" },
  { type: "command" as const, text: "$ status" },
  { type: "output" as const, text: "Open to opportunities" },
  { type: "prompt" as const, text: "$ " },
];

export default function Terminal() {
  const reducedMotion = useReducedMotion();
  const [visibleLines, setVisibleLines] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [started, setStarted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  // Start typing when section comes into view
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started || visibleLines >= lines.length) return;

    const line = lines[visibleLines];
    if (!line || line.type === "prompt") return;

    let charIndex = 0;
    const text = line.text;

    const interval = setInterval(() => {
      if (charIndex <= text.length) {
        setCurrentText(text.slice(0, charIndex));
        charIndex++;
      } else {
        clearInterval(interval);
        setTimeout(
          () => {
            setVisibleLines((prev) => prev + 1);
            setCurrentText("");
          },
          line.type === "command" ? 250 : 80
        );
      }
    }, reducedMotion ? 0 : line.type === "command" ? 28 : 8);

    return () => clearInterval(interval);
  }, [visibleLines, started, reducedMotion]);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [visibleLines, currentText]);

  return (
    <section ref={sectionRef} className="relative py-24 lg:py-32" aria-labelledby="terminal-heading">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeading
          title="Terminal"
          id="terminal-heading"
          align="center"
          subtitle="About Me"
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto"
        >
          <GlassCard hover={false}>
            <div className="rounded-xl overflow-hidden bg-[#0d1117] border border-[#21262d]">
              <div className="flex items-center gap-2 px-4 py-3 bg-[#161b22] border-b border-[#21262d]">
                <div className="w-3 h-3 rounded-full bg-[#ff5f57]" aria-hidden="true" />
                <div className="w-3 h-3 rounded-full bg-[#febc2e]" aria-hidden="true" />
                <div className="w-3 h-3 rounded-full bg-[#28c840]" aria-hidden="true" />
                <span className="ml-2 text-xs text-[#8b949e] font-[family-name:var(--font-mono)]">
                  youssef@portfolio ~ %
                </span>
              </div>
              <div
                ref={containerRef}
                className="p-4 font-[family-name:var(--font-mono)] text-sm max-h-[320px] overflow-y-auto"
                role="log"
                aria-label="Terminal output"
                aria-live="polite"
              >
                {lines.slice(0, visibleLines).map((line, i) => (
                  <div key={i} className="leading-relaxed">
                    {line.type === "comment" && (
                      <span className="text-[#8b949e]">{line.text}</span>
                    )}
                    {line.type === "command" && (
                      <span className="text-[#f0f6fc]">{line.text}</span>
                    )}
                    {line.type === "output" && (
                      <span className="text-[#79c0ff]">{line.text}</span>
                    )}
                  </div>
                ))}
                {visibleLines < lines.length && currentText && (
                  <div className="leading-relaxed">
                    {lines[visibleLines]?.type === "command" ? (
                      <span className="text-[#f0f6fc]">{currentText}</span>
                    ) : (
                      <span className="text-[#79c0ff]">{currentText}</span>
                    )}
                    <span
                      className="inline-block w-2 h-4 bg-[#f0f6fc] ml-0.5 align-middle"
                      style={{ animation: "blink-caret 1s step-end infinite" }}
                      aria-hidden="true"
                    />
                  </div>
                )}
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}
