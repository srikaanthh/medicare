import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { OmiNavbar } from '@/components/sections/omi-navbar';
import { OmiFooter } from '@/components/sections/omi-footer';

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MediSave - Find Affordable Healthcare in the US",
  description: "Compare healthcare costs across US states, find affordable doctors and hospitals, and see exactly what your insurance covers.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${playfair.variable} antialiased min-h-screen bg-[#F5F0EB] text-[#1A1A1A]`}>
        <OmiNavbar />
        <main>{children}</main>
        <OmiFooter />
      </body>
    </html>
  );
}
