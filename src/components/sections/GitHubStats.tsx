"use client";

import { useState } from "react";
import { useReducedMotion } from "@/hooks/useAnimations";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import MagneticButton from "@/components/ui/MagneticButton";
import { SITE_CONFIG } from "@/lib/data";
import { GithubIcon } from "@/components/ui/Icons";
import { ExternalLink, Star, GitFork, Code2, Users } from "lucide-react";

const STATS_URL = `https://github-readme-stats.vercel.app/api?username=eng-yossef&show_icons=true&theme=transparent&bg_color=18181b&title_color=818cf8&text_color=a1a1aa&icon_color=818cf8&border_color=27272a&hide_border=true&include_all_commits=true&count_private=true`;
const STREAK_URL = `https://github-readme-streak-stats.herokuapp.com/?user=eng-yossef&theme=transparent&background=18181b&ring=818cf8&fire=a78bfa&currStreakLabel=c4b5fd&sideLabels=a1a1aa&currStreakNum=fafafa&sideNums=a1a1aa&dates=52525b&border=27272a`;

function StatImage({
  src,
  alt,
  fallbackLabel,
}: {
  src: string;
  alt: string;
  fallbackLabel: string;
}) {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  return (
    <div className="rounded-xl overflow-hidden bg-[var(--color-bg-tertiary)] border border-[var(--color-border-subtle)] p-4 min-h-[120px] flex items-center justify-center">
      {!error ? (
        <img
          src={src}
          alt={alt}
          width={495}
          height={195}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          onError={() => setError(true)}
          className={`w-full max-w-md mx-auto transition-opacity duration-300 ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
        />
      ) : (
        <div className="text-center py-4">
          <Code2 className="w-8 h-8 mx-auto mb-2 text-[var(--color-text-muted)] opacity-40" />
          <p className="text-xs text-[var(--color-text-muted)]">{fallbackLabel}</p>
          <a
            href={SITE_CONFIG.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-[var(--color-accent-primary)] hover:underline mt-1 inline-block"
          >
            View on GitHub
          </a>
        </div>
      )}
      {!loaded && !error && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-6 h-6 border-2 border-[var(--color-accent-primary)] border-t-transparent rounded-full animate-spin" />
        </div>
      )}
    </div>
  );
}

export default function GitHubStats() {
  const reducedMotion = useReducedMotion();

  return (
    <section className="relative py-24 lg:py-32" aria-labelledby="github-heading">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeading title="Open Source" id="github-heading" />

        <GlassCard delay={0.1} hover={false}>
          <div className="space-y-6">
            <StatImage
              src={STATS_URL}
              alt="GitHub stats for eng-yossef"
              fallbackLabel="GitHub stats unavailable"
            />

            <StatImage
              src={STREAK_URL}
              alt="GitHub streak stats for eng-yossef"
              fallbackLabel="Streak stats unavailable"
            />

            <div className="flex justify-center">
              <MagneticButton variant="secondary" size="md" href={SITE_CONFIG.github}>
                <GithubIcon className="w-4 h-4" />
                View Full Profile
                <ExternalLink className="w-3 h-3" />
              </MagneticButton>
            </div>
          </div>
        </GlassCard>
      </div>
    </section>
  );
}
