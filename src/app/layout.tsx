import type { Metadata } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import "./globals.css";
import "./blog/blog.css";
import { siteUrl } from "@/lib/site-url";

const inter = localFont({
  src: "../../public/fonts/inter-latin-variable.woff2",
  variable: "--font-inter",
  display: "swap",
  weight: "400 900",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "GOFASTGERMANY | Your Future in Germany Starts Here",
  description: "Personalized guidance for studying, vocational training, university applications, and your career journey in Germany. Start with GOFASTGERMANY.",
  alternates: { canonical: "/" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className={inter.variable}>{children}</body>
    </html>
  );
}
