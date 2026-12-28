import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  metadataBase: new URL("https://hallucinationengineering.com"),
  title: "Hallucination Engineering LLC",
  description:
    "A Fairfax, Virginia software company building SaaS products and AI-based engineering websites and apps. Co-founded by Brian Hoffman and Aidin Hoffman.",
  alternates: {
    canonical: "https://hallucinationengineering.com",
  },
  openGraph: {
    title: "Hallucination Engineering LLC",
    description:
      "A Fairfax, Virginia software company building SaaS products and AI-based engineering websites and apps. Co-founded by Brian Hoffman and Aidin Hoffman.",
    url: siteUrl,
    siteName: "Hallucination Engineering LLC",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://hallucinationengineering.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "Hallucination Engineering LLC",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["https://hallucinationengineering.com/og-image.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
