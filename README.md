# Youssef Khaled Abdou — Portfolio

A premium, production-ready portfolio website built with **Next.js**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

## 📸 Portfolio Preview

<p align="center">
  <img src="./public/screenshot.png" alt="Youssef Khaled Portfolio Preview" width="100%">
</p>

## 🌐 Live Demo

**🔗 Portfolio:** https://portfolio-xi-roan-86.vercel.app

> Experience the live portfolio with interactive animations, case studies, and responsive design.

---

## 🚀 Tech Stack

- **Framework:** Next.js 16 + React 19
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4
- **Animations:** Framer Motion
- **Icons:** Lucide React + Custom SVG
- **Deployment:** Vercel

## ✨ Features

- Dark mode glassmorphism design
- Aurora gradient animated backgrounds
- Interactive particle network
- Mouse glow following cursor
- Custom cursor (desktop)
- Typing animation in hero
- Magnetic buttons with spring physics
- Project filtering and case study modals
- Interactive terminal section
- Command palette (⌘/Ctrl + K)
- Scroll progress indicator
- Loading screen with progress bar
- Fully responsive experience
- SEO optimized (JSON-LD, Open Graph, sitemap, robots.txt)
- Accessibility optimized

## 🛠️ Getting Started

```bash
npm install
npm run dev
```

Open **http://localhost:3000**.

## 🚀 Deployment to Vercel

1. Push your repository to GitHub.
2. Import the repository into Vercel.
3. Click **Deploy**.

Or deploy using the CLI:

```bash
npx vercel --prod
```

## 📁 Project Structure

```text
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── globals.css
│   ├── sitemap.ts
│   └── robots.ts
├── components/
│   ├── layout/
│   ├── sections/
│   ├── ui/
│   ├── effects/
│   └── CommandPalette.tsx
├── hooks/
│   └── useAnimations.ts
└── lib/
    ├── data.ts
    └── utils.ts
```

## 🎨 Customization

All portfolio content is centralized in:

```text
src/lib/data.ts
```

You can easily customize:

- Personal information
- Navigation links
- Skills
- Projects
- Achievements
- Training
- Timeline

## ⚡ Performance

- Static generation
- Dynamic imports
- Optimized package imports
- AVIF & WebP image optimization
- Font preloading

## 📄 License

MIT