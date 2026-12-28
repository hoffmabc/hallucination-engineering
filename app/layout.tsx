import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { PerceptionProvider } from "@/components/PerceptionProvider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://hallucinationengineering.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Hallucination Engineering LLC",
  description:
    "A Fairfax, Virginia software company building SaaS products and AI-based engineering websites and apps. Co-founded by Brian Hoffman and Aidin Hoffman.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Hallucination Engineering LLC",
    description:
      "A Fairfax, Virginia software company building SaaS products and AI-based engineering websites and apps. Co-founded by Brian Hoffman and Aidin Hoffman.",
    url: siteUrl,
    siteName: "Hallucination Engineering LLC",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <PerceptionProvider>{children}</PerceptionProvider>
      </body>
    </html>
  );
}
