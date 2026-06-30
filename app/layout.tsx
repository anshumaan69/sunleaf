import type { Metadata } from "next";
import { Cinzel, Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sunleaf | Crafted Legacies — Royal Heritage Advisory",
  description:
    "You aren't just looking for a house; you're looking for a legacy. Sunleaf matches you with architect-designed estates that offer actual value — not just fancy brochures.",
  keywords: [
    "Sunleaf",
    "Luxury Real-Estate",
    "Crafted Legacies",
    "Royal Heritage Advisory",
    "Architect-led real estate",
    "Boutique property consultancy India",
    "Luxury villas Bali",
    "Architectural estates Lonavala",
    "Luxury penthouses Worli Mumbai",
  ],
  authors: [{ name: "Sunleaf Heritage Advisory" }],
  openGraph: {
    title: "Sunleaf | Crafted Legacies — Royal Heritage Advisory",
    description:
      "You aren't just looking for a house; you're looking for a legacy. We match you with architect-designed estates that offer actual value.",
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
      className={`${cinzel.variable} ${cormorant.variable} ${plusJakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
