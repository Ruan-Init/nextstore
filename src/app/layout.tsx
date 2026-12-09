import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "NextStore — Quality Electronics",
    template: "%s | NextStore",
  },
  description:
    "NextStore is a demo electronics store built with Next.js 16, TypeScript and Tailwind CSS. Browse headphones, laptops, cameras and more.",
  keywords: ["e-commerce", "electronics", "Next.js", "demo store"],
  openGraph: {
    title: "NextStore — Quality Electronics",
    description:
      "A demo electronics store built with Next.js 16, TypeScript and Tailwind CSS.",
    type: "website",
    images: [
      {
        url: "https://nextstore-rouge.vercel.app/og-image.png",
        width: 1200,
        height: 630,
        alt: "NextStore — Quality Electronics",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NextStore — Quality Electronics",
    description:
      "A demo electronics store built with Next.js 16, TypeScript and Tailwind CSS.",
    images: ["https://nextstore-rouge.vercel.app/og-image.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-ink font-sans text-cream">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
