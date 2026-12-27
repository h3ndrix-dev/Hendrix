import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import SiteChrome from "@/components/site-chrome";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

const siteOrigin = process.env.SITE_URL?.trim();
const metadataBase = siteOrigin ? new URL(siteOrigin) : undefined;
const socialImage = metadataBase ? new URL("/api/og", metadataBase).toString() : undefined;
const siteTitle = "HENDRIX — Technology, creativity, and everything between";
const siteDescription = "A personal digital space by Testimony Moronkola, exploring technology, creativity, photography, writing, and experiments.";

export const metadata: Metadata = {
  ...(metadataBase ? { metadataBase } : {}),
  title: siteTitle,
  description: siteDescription,
  applicationName: "HENDRIX",
  openGraph: {
    type: "website",
    siteName: "HENDRIX",
    title: siteTitle,
    description: siteDescription,
    ...(socialImage ? { images: [socialImage] } : {}),
  },
  twitter: {
    card: socialImage ? "summary_large_image" : "summary",
    title: siteTitle,
    description: siteDescription,
    ...(socialImage ? { images: [socialImage] } : {}),
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${inter.variable} ${spaceGrotesk.variable} ${jetBrainsMono.variable}`} suppressHydrationWarning>
      <body><SiteChrome>{children}</SiteChrome></body>
    </html>
  );
}
