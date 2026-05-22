import type { Metadata } from "next";
import { Newsreader, Lato } from "next/font/google";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-newsreader",
  style: ["normal", "italic"],
});

const lato = Lato({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
  variable: "--font-lato",
});

export const metadata: Metadata = {
  title: "Sztuka Komunikacji | Ela Cwynar-Budzińska",
  description: "Miejsce dla wszystkich, którzy chcą mieć fajne relacje w domu i w pracy. Komunikacja biznesowa i warsztaty dla par.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl" className="scroll-smooth">
      <body className={`${lato.variable} ${newsreader.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
