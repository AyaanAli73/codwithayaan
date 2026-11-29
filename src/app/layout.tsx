import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import LiquidGlassController from "@/components/LiquidGlassController";
import StructuredData from "@/components/StructuredData";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  weight: ["400", "500"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#F5F7FB",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://codewithayaan.vercel.app"),
  applicationName: "Ayaan Ali — Mohammad Ayaan Ali Portfolio",
  title: {
    default: "Ayaan Ali (Mohammad Ayaan Ali) | Full Stack Developer in Jodhpur",
    template: "%s | Ayaan Ali",
  },
  description:
    "Official portfolio of Ayaan Ali (Mohammad Ayaan Ali / codewithayaan) — Full Stack Developer & 3D Web Engineer in Jodhpur, Rajasthan (MAUJ). Building Next.js apps, Salora SaaS, Royal Stay HMS, House Tour 3D, NucleoVision & interactive WebGL tools.",
  keywords: [
    "Ayaan Ali",
    "Mohammad Ayaan Ali",
    "Md Ayaan Ali",
    "Ayaan",
    "codewithayaan",
    "code with ayaan",
    "AyaanAli73",
    "Ayaan Ali portfolio",
    "Ayaan Ali developer",
    "Ayaan Ali software engineer",
    "Ayaan Ali full stack developer",
    "Ayaan Ali Jodhpur",
    "Ayaan Ali Rajasthan",
    "Ayaan Ali MAUJ",
    "Maulana Azad University Jodhpur developer",
    "Full Stack Developer Jodhpur",
    "Web Developer Jodhpur",
    "Freelance Web Developer Jodhpur",
    "Next.js Developer Jodhpur",
    "React Developer Jodhpur",
    "Full Stack Developer India",
    "Next.js Developer India",
    "React Developer India",
    "TypeScript Developer India",
    "Three.js 3D Web Developer",
    "WebGL Developer India",
    "Node.js Developer",
    "Python FastAPI Developer",
    "Firebase Developer",
    "House Tour Aeralines 3D",
    "Salora Salon Management System",
    "Royal Stay HMS",
    "NucleoVision 3D",
    "Hacker Simulator Ayaan",
    "Solar System 3D Ayaan",
  ],
  authors: [{ name: "Mohammad Ayaan Ali", url: "https://codewithayaan.vercel.app" }],
  creator: "Mohammad Ayaan Ali",
  publisher: "Mohammad Ayaan Ali",
  category: "technology",
  alternates: {
    canonical: "https://codewithayaan.vercel.app",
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
  verification: {
    google: [
      "PsmQSKHFvWvCILYys80V_bnLEiA7N36Mm9y2lL4RNV8",
      "dsfCjdAEAklvsw-eLqooGTQhMp8eyjyLsY3AhUoXJh4",
      "gurPIw9nsS5z-jEGvYBW4DVflyQA3Rr6NoHksBrlqJM",
    ],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://codewithayaan.vercel.app",
    siteName: "Ayaan Ali — codewithayaan",
    title: "Ayaan Ali (Mohammad Ayaan Ali) | Full Stack Developer in Jodhpur",
    description:
      "Explore projects by Ayaan Ali (Mohammad Ayaan Ali) — Next.js applications, Salora SaaS, Royal Stay HMS, House Tour 3D path tracer, NucleoVision & 3D WebGL experiences.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ayaan Ali (Mohammad Ayaan Ali) | Full Stack Developer",
    description:
      "Full Stack Developer in Jodhpur, Rajasthan (MAUJ) building Next.js systems, SaaS products & 3D WebGL experiences.",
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
      className={`${bricolage.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
      <body className="min-h-screen bg-[#F5F7FB] text-[#141413] antialiased selection:bg-[#F6B93B]/45 selection:text-[#141413]">
        <StructuredData />
        <LiquidGlassController />
        {children}
      </body>
    </html>
  );
}
