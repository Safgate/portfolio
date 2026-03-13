import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { PageLoader } from "@/components/animations/PageLoader";
import { Navbar } from "@/components/layout/Navbar";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ahmed Azimi | AI Automation Builder | SaaS Developer",
  description:
    "I build AI tools and automation systems that help businesses run themselves. Restaurant POS, AI receptionists, workflow automation, and SaaS products.",
  keywords: [
    "AI automation",
    "SaaS developer",
    "POS systems",
    "restaurant technology",
    "workflow automation",
  ],
  openGraph: {
    title: "Ahmed Azimi | AI Automation Builder",
    description: "Building AI tools and automation systems for businesses",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} antialiased bg-[#050816] text-slate-200`}
      >
        <PageLoader />
        <CustomCursor />
        <Navbar />
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
