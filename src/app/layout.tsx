import type { Metadata } from "next";
import { Bebas_Neue, Barlow_Condensed, Barlow, Rajdhani } from "next/font/google";
import "./globals.css";

const display = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap",
});

const cond = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["300", "400", "600"],
  variable: "--font-cond",
  display: "swap",
});

const body = Barlow({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-body",
  display: "swap",
});

const cta = Rajdhani({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Shrouded Frontier | Sci-Fi Bounty Hunter Sandbox",
  description:
    "Hunt the wicked across the edge of a dying galaxy. A bounty hunter sandbox where every contract bends the frontier. Wishlist on Steam.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={`${display.variable} ${cond.variable} ${body.variable} ${cta.variable} font-body bg-bg text-bone antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
