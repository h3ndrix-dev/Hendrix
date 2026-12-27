import type { Metadata } from "next";
import SiteChrome from "@/components/site-chrome";
import "./globals.css";

export const metadata: Metadata = {
  title: "HENDRIX — Technology, creativity, and everything between",
  description: "A personal digital space by Testimony Moronkola, exploring technology, creativity, photography, writing, and experiments.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body><SiteChrome>{children}</SiteChrome></body>
    </html>
  );
}
