import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://youssef-khaled.dev"),
  title: {
    default: "Youssef Khaled Abdou — Full-Stack .NET & AI Systems Engineer",
    template: "%s | Youssef Khaled Abdou",
  },
  description:
    "Full-Stack .NET & AI Systems Engineer specializing in RAG, Multi-Agent Systems, and enterprise software. 1st Place Arab Olympiad for AI.",
  keywords: [
    "Software Engineer",
    "Full-Stack Developer",
    "ASP.NET Core",
    "AI Engineer",
    "RAG",
    "Multi-Agent Systems",
    "LLM",
    "Machine Learning",
    "Python",
    "C#",
    "Angular",
    "FastAPI",
    "Youssef Khaled Abdou",
  ],
  authors: [{ name: "Youssef Khaled Abdou" }],
  creator: "Youssef Khaled Abdou",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://youssef-khaled.dev",
    siteName: "Youssef Khaled Abdou — Portfolio",
    title: "Youssef Khaled Abdou — Full-Stack .NET & AI Systems Engineer",
    description:
      "Full-Stack .NET & AI Systems Engineer specializing in RAG, Multi-Agent Systems, and enterprise software. 1st Place Arab Olympiad for AI.",
    images: [
      {
        url: "/youssef-khaled-abdou.png",
        width: 1200,
        height: 630,
        alt: "Youssef Khaled Abdou — Full-Stack .NET & AI Systems Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Youssef Khaled Abdou — Full-Stack .NET & AI Systems Engineer",
    description:
      "Full-Stack .NET & AI Systems Engineer specializing in RAG, Multi-Agent Systems, and enterprise software.",
    images: ["/youssef-khaled-abdou.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Youssef Khaled Abdou",
    jobTitle: "Full-Stack .NET & AI Systems Engineer",
    url: "https://youssef-khaled.dev",
    image: "/youssef-khaled-abdou.png",
    sameAs: [
      "https://github.com/eng-yossef",
      "https://linkedin.com/in/yossef-khaled",
    ],
    knowsAbout: [
      "Software Engineering",
      "Artificial Intelligence",
      "ASP.NET Core",
      "Python",
      "Machine Learning",
      "RAG",
      "Multi-Agent Systems",
      "Full-Stack Development",
    ],
  };

  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <head>
        <link rel="icon" href="/youssef-khaled-abdou.png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-[var(--color-bg-primary)] text-[var(--color-text-primary)] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[var(--color-accent-primary)] focus:text-white focus:outline-none"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
