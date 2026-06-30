import type { Metadata } from "next";
import { Syne, Plus_Jakarta_Sans, Space_Mono } from "next/font/google";
import "./globals.css";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["700", "800"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const spaceMono = Space_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Sunleaf | Architect-Led Estates & Penthouses",
  description: "A private boutique property consultancy representing architecturally significant residences and raw land across India, Bali, Thailand, and Australia. Built for generational collectors.",
  keywords: ["Sunleaf", "Architect-led real estate", "Boutique property consultancy India", "Luxury villas Bali", "Architectural estates Lonavala", "Luxury penthouses Worli Mumbai"],
  authors: [{ name: "Sunleaf Design Studio" }],
  openGraph: {
    title: "Sunleaf | Architect-Led Estates & Penthouses",
    description: "A private boutique property consultancy representing architecturally significant residences and raw land across India, Bali, Thailand, and Australia.",
    type: "website",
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
      className={`${syne.variable} ${plusJakartaSans.variable} ${spaceMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

