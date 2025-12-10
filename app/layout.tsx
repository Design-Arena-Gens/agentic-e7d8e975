import type { Metadata } from "next";
import { Hind, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter"
});

const hind = Hind({
  subsets: ["latin", "devanagari"],
  weight: ["400", "600"],
  variable: "--font-hind"
});

export const metadata: Metadata = {
  title: "पिता की लड़ाई | Story of a Father's Stand",
  description:
    "A narrative experience highlighting a father's determination to protect his daughter's childhood."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="hi" className={`${inter.variable} ${hind.variable}`}>
      <body>{children}</body>
    </html>
  );
}
