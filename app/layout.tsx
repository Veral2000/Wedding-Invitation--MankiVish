import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mansi & Veral | MankiVish — The Wedding",
  description:
    "With the blessings of our families, join us as Mansi and Veral begin their forever. Sunday, 28 February 2027.",
  openGraph: {
    title: "Mansi & Veral — MankiVish",
    description: "Two souls. One forever. 28 February 2027.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
