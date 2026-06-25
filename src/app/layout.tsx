import type { Metadata } from "next";
import { Cormorant_Garamond, Outfit, Space_Mono } from "next/font/google";
import "./globals.css";
import LenisProvider from "@/components/LenisProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "600"],
  variable: "--font-cormorant",
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-outfit",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-space-mono",
});

export const metadata: Metadata = {
  title: {
    default: "Ember & Bloom — Fine Casual Dining in Bhubaneswar",
    template: "%s | Ember & Bloom",
  },
  description:
    "Ember & Bloom is Bhubaneswar's premier all-day dining cafe. Wood-fired cuisine, specialty coffee, and an indoor garden in Jaydev Vihar, Odisha.",
  keywords:
    "cafe Bhubaneswar, restaurant Jaydev Vihar, wood fire cafe, specialty coffee Odisha, all day dining Bhubaneswar, Ember Bloom",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${cormorant.variable} ${outfit.variable} ${spaceMono.variable} antialiased selection:bg-[#D4A853] selection:text-[#0E0C0A]`}
      >
        <LenisProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </LenisProvider>
      </body>
    </html>
  );
}
