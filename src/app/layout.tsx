import type { Metadata } from "next";
import { Titan_One, Nunito } from "next/font/google";
import "./globals.css";

const titanOne = Titan_One({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
});

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "600", "800"], // Heavier weights for retro feel
});

export const metadata: Metadata = {
  title: "Rollin' Pastry Shop",
  description: "Fun, fresh, and tasty treats baked daily!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body className={`${titanOne.variable} ${nunito.variable} antialiased min-h-screen flex flex-col`}>
        {children}
      </body>
    </html>
  );
}
