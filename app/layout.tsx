import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import { restaurant } from "@/lib/data";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: restaurant.meta.name,
  description: restaurant.meta.description,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang={restaurant.meta.locale}
      className={`${playfair.variable} ${inter.variable}`}
      style={
        {
          "--color-primary": restaurant.meta.primaryColor,
          "--color-accent": restaurant.meta.accentColor,
        } as React.CSSProperties
      }
    >
      <body className="font-sans antialiased bg-black text-white">
        {children}
      </body>
    </html>
  );
}
