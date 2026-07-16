# Youssef Khaled Abdou — Portfolio

A premium, production-ready portfolio website built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.

## Tech Stack

- **Framework:** Next.js 16 + React 19
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4
- **Animations:** Framer Motion, GSAP-ready
- **Icons:** Lucide React + Custom SVG
- **Deployment:** Vercel

## Features

- Dark mode glassmorphism design
- Aurora gradient animated backgrounds
- Interactive particle network
- Mouse glow following cursor
- Custom cursor (desktop)
- Typing animation in hero
- Magnetic buttons with spring physics
- Project filtering and case study modals
- Interactive terminal section
- Command palette (Cmd+K)
- Scroll progress indicator
- Loading screen with progress bar
- Responsive mobile experience
- SEO optimized (JSON-LD, Open Graph, sitemap, robots.txt)
- Accessibility optimized

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deployment to Vercel

1. Push to GitHub
2. Import repository on [vercel.com](https://vercel.com)
3. Deploy

Or use CLI:

```bash
npx vercel --prod
```

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with SEO metadata
│   ├── page.tsx            # Main page assembling all sections
│   ├── globals.css         # Design tokens, animations, utilities
│   ├── sitemap.ts          # Dynamic sitemap generation
│   └── robots.ts           # Robots.txt configuration
├── components/
│   ├── layout/             # Navbar, Footer, CustomCursor, ScrollProgress, LoadingScreen
│   ├── sections/           # Hero, About, Projects, TechStack, Achievements, etc.
│   ├── ui/                 # GlassCard, Badge, MagneticButton, SectionHeading, Icons
│   ├── effects/            # ParticleBackground, AuroraBackground, MouseGlow
│   └── CommandPalette.tsx  # Keyboard-accessible command palette
├── hooks/
│   └── useAnimations.ts    # Custom hooks for typing, scroll, intersection, etc.
└── lib/
    ├── data.ts             # All portfolio data (projects, skills, achievements)
    └── utils.ts            # Utility functions (cn, formatDate)
```

## Customization

All data is centralized in `src/lib/data.ts`. Update the following to personalize:

- Personal information (SITE_CONFIG)
- Navigation links (NAV_LINKS)
- Skills (SKILL_CATEGORIES)
- Projects (PROJECTS)
- Achievements (ACHIEVEMENTS)
- Training history (TRAINING)
- Timeline (TIMELINE)

## Performance

- Static generation for all pages
- Dynamic imports for heavy components
- Optimized package imports
- Image format optimization (AVIF, WebP)
- Font preloading

## License

MIT
