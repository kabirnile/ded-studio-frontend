import type { Metadata, Viewport } from "next";
import { Fraunces, Inter, JetBrains_Mono } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import { SITE_CONFIG } from "@/config/site";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SmoothScrollProvider } from "@/components/motion/SmoothScrollProvider";
import { ScrollProgressBar } from "@/components/motion/ScrollProgressBar";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: "variable",
  style: ["normal", "italic"],
  axes: ["SOFT", "opsz"],
  display: "swap",
  variable: "--font-fraunces",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: "DED Studio — Make beautiful screen recordings for Windows",
    template: "%s · DED Studio",
  },
  description:
    "Free & open-source screen recorder and motion studio for Windows 10 & 11 by Deducia, Inc. Automatic zoom, silky cursor animation, dynamic webcam bubbles, .deducia projects, and watermark-free 4K 60fps MP4 & GIF exports.",
  keywords: [
    "DED Studio",
    "Deducia",
    "Windows screen recorder",
    "auto zoom screen recorder",
    "silky cursor animation",
    "dynamic webcam bubble",
    "open source screen recording studio",
    "4K 60fps screen recording Windows",
    "deducia file",
  ],
  authors: [{ name: SITE_CONFIG.founderName, url: SITE_CONFIG.xUrl }],
  creator: SITE_CONFIG.companyName,
  publisher: SITE_CONFIG.companyName,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: SITE_CONFIG.siteUrl,
    siteName: SITE_CONFIG.productName,
    title: "DED Studio — Make beautiful screen recordings for Windows",
    description:
      "Automatic zoom, silky cursor motion, dynamic webcam bubbles, and watermark-free 4K 60fps MP4 & GIF exports on Windows 10/11.",
    images: [
      {
        url: "/brand/og-cover.png",
        width: 1200,
        height: 630,
        alt: "DED Studio — Make beautiful screen recordings for Windows",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    creator: SITE_CONFIG.xHandle,
    title: "DED Studio — Make beautiful screen recordings for Windows",
    description:
      "Free & open-source Windows screen recorder with auto-zoom, silky cursor motion, and 4K 60fps export.",
    images: ["/brand/og-cover.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen bg-black font-sans text-[#F5F5F7] antialiased selection:bg-white/20 selection:text-white">
        <SmoothScrollProvider>
          <ScrollProgressBar />
          <Navbar />
          <main className="relative flex min-h-screen flex-col overflow-x-clip bg-black">
            {children}
          </main>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
