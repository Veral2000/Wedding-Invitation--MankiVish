import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mansi & Veral | MankiVish — The Wedding",
  description:
    "With the blessings of our families, join us as Mansi and Veral begin their forever. Sunday, 28 February 2027.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "Mansi & Veral — MankiVish",
    description: "Two souls. One forever. 28 February 2027.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${cormorant.variable} ${dmSans.variable}`}>{children}</body>
    </html>
  );
}
