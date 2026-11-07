import type { Metadata, Viewport } from "next";
import { Arimo, Saira } from "next/font/google";
import "./globals.css";

// Saira (variable width + weight) stands in for the PSP's New Rodin DB:
// the same squarish, slightly extended letterforms. Arimo is the Helvetica-like
// face used for the start-up credits.
const saira = Saira({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-saira",
  display: "swap",
});

const arimo = Arimo({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-arimo",
  display: "swap",
});

const title = "Rayyan Khan — AI/Software Engineer & Technical Project Manager";
const description =
  "Portfolio of M. Rayyan Khan, a FAST-NUCES Computer Science student building computer-vision safety systems, LLM tool-calling agents and RAG assistants, and managing their delivery. Presented as a PSP-style cross media bar.";

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio33-sigma.vercel.app"),
  title,
  description,
  applicationName: "Rayyan Khan Portfolio",
  authors: [{ name: "M. Rayyan Khan", url: "https://github.com/rayyankhan33" }],
  keywords: [
    "Rayyan Khan",
    "AI engineer",
    "technical project manager",
    "computer vision",
    "YOLOv8",
    "LangChain",
    "RAG",
    "FastAPI",
    "FAST-NUCES",
    "Islamabad",
  ],
  openGraph: {
    type: "website",
    url: "/",
    title,
    description,
    siteName: "Rayyan Khan Portfolio",
  },
  twitter: { card: "summary_large_image", title, description },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#000000",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${saira.variable} ${arimo.variable}`}>
      <body>{children}</body>
    </html>
  );
}
