import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "KimiCode - AI Coding Agent That Actually Understands",
  description: "Meet KimiCode, the intelligent coding companion that reads your codebase, understands your intent, and writes production-ready code. Ship faster with AI that thinks like a senior developer.",
  keywords: ["AI coding", "coding agent", "developer tools", "AI assistant", "code generation", "programming"],
  authors: [{ name: "KimiCode" }],
  openGraph: {
    title: "KimiCode - AI Coding Agent That Actually Understands",
    description: "Ship faster with AI that thinks like a senior developer.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "KimiCode - AI Coding Agent That Actually Understands",
    description: "Ship faster with AI that thinks like a senior developer.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
