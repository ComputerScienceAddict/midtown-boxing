import type { Metadata, Viewport } from "next";
import { Inter, Bebas_Neue } from "next/font/google";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
};

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const bebas = Bebas_Neue({
  variable: "--font-bebas",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Midtown Boxing Fitness | Fresno, CA",
  description:
    "No-contact boxing fitness for all ages and ability levels. Build strength, endurance, and confidence at Midtown Boxing Fitness in Fresno, CA.",
  keywords: [
    "boxing",
    "fitness",
    "Fresno",
    "midtown",
    "no contact boxing",
    "youth boxing",
    "boxing classes",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${bebas.variable} antialiased`}>
        <div className="grain" />
        {children}
      </body>
    </html>
  );
}
