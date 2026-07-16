"use client";

import dynamic from "next/dynamic";

const LoadingScreen = dynamic(() => import("@/components/layout/LoadingScreen"), { ssr: false });
const Navbar = dynamic(() => import("@/components/layout/Navbar"), { ssr: false });
const ScrollProgress = dynamic(() => import("@/components/layout/ScrollProgress"), { ssr: false });
const CustomCursor = dynamic(() => import("@/components/layout/CustomCursor"), { ssr: false });
const CommandPalette = dynamic(() => import("@/components/CommandPalette"), { ssr: false });
const ParticleBackground = dynamic(() => import("@/components/effects/ParticleBackground"), { ssr: false });
const AuroraBackground = dynamic(() => import("@/components/effects/AuroraBackground"), { ssr: false });
const MouseGlow = dynamic(() => import("@/components/effects/MouseGlow"), { ssr: false });

import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Projects from "@/components/sections/Projects";
import TechStack from "@/components/sections/TechStack";
import Achievements from "@/components/sections/Achievements";
import Education from "@/components/sections/Education";
import Timeline from "@/components/sections/Timeline";
import GitHubStats from "@/components/sections/GitHubStats";
import Terminal from "@/components/sections/Terminal";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <LoadingScreen />
      <AuroraBackground />
      <ParticleBackground />
      <MouseGlow />
      <ScrollProgress />
      <CustomCursor />
      <CommandPalette />

      <div className="relative z-10">
        <Navbar />
        <main id="main-content">
          <Hero />
          <About />
          <Projects />
          <TechStack />
          <Achievements />
          <Education />
          <Timeline />
          <GitHubStats />
          <Terminal />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}
