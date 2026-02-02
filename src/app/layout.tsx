import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/ui/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "vanta/ui",
  description: "The Dark Mode Masterclass",
};

import { IsolationProvider } from "@/context/IsolationContext";
import { IsolationChamber } from "@/components/ui/IsolationChamber";

// ... existing imports

import { CustomCursor } from "@/components/ui/CustomCursor";
import { SmoothScroll } from "@/components/ui/SmoothScroll";

// ... existing imports

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased font-sans bg-black text-white cursor-none`}
      >
        <IsolationProvider>
          <SmoothScroll />
          <CustomCursor />
          <IsolationChamber />
          {children}
        </IsolationProvider>
      </body>
    </html>
  );
}
