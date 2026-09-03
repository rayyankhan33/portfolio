import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "M. Rayyan Khan | AI Engineer & Technical Project Manager",
  description:
    "Results-driven Computer Science graduate specializing in AI/ML engineering, technical project management, full-stack development, and agile delivery. Portfolio showcasing production-grade AI systems, computer vision pipelines, and enterprise software solutions.",
  keywords: [
    "AI Engineer",
    "Technical Project Manager",
    "Full Stack Developer",
    "Product Designer",
    "Machine Learning",
    "Computer Vision",
    "RAG Systems",
    "Python",
    "React",
    "Next.js",
    "FAST-NUCES",
  ],
  authors: [{ name: "M. Rayyan Khan" }],
  openGraph: {
    title: "M. Rayyan Khan | AI Engineer & Technical Project Manager",
    description:
      "Portfolio of M. Rayyan Khan — AI/ML Engineer, Technical Project Manager, and Full-Stack Developer.",
    type: "website",
    url: "https://portfolio33-sigma.vercel.app",
  },
};

import Navbar from "@/components/Navbar";
import FloatingTags from "@/components/FloatingTags";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased bg-background text-foreground">
        <Navbar />
        <FloatingTags />
        {children}
      </body>
    </html>
  );
}
