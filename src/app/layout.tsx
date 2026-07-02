import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Pranav Roy — AI & ML Engineer | Portfolio",
  description:
    "Pranav Roy is a B.Tech AI & ML student and engineer specializing in machine learning, NLP, computer vision, and LLM-based applications. Explore projects in RAG, brain-computer interfaces, and multi-agent AI recruitment.",
  keywords: [
    "Pranav Roy",
    "AI Engineer",
    "Machine Learning",
    "Deep Learning",
    "NLP",
    "Computer Vision",
    "RAG",
    "LLM",
    "TensorFlow",
    "PyTorch",
    "LangChain",
    "Portfolio",
  ],
  authors: [{ name: "Pranav Roy" }],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
  openGraph: {
    title: "Pranav Roy — AI & ML Engineer",
    description:
      "B.Tech AI & ML engineer building scalable AI solutions across NLP, computer vision, and LLM applications.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pranav Roy — AI & ML Engineer",
    description:
      "B.Tech AI & ML engineer building scalable AI solutions across NLP, computer vision, and LLM applications.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
