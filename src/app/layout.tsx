import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import {
  ClerkProvider,
  SignedIn,
  UserButton,
} from "@clerk/nextjs";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "YouTube Thumbnail Generator",
  description: "AI-powered YouTube thumbnail generator with character images and customizable settings",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body
          className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        >
          <SignedIn>
            <header className="bg-white/80 backdrop-blur-md border-b border-white/20 shadow-sm">
              <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-[#6C63FF] to-[#38BDF8] flex items-center justify-center">
                    <span className="text-white font-bold text-sm">GT</span>
                  </div>
                  <h1 className="text-xl font-bold font-poppins bg-gradient-to-r from-[#6C63FF] to-[#38BDF8] bg-clip-text text-transparent">
                    GetYourThumbnail
                  </h1>
                </div>
                <div className="flex gap-3">
                  <UserButton />
                </div>
              </div>
            </header>
          </SignedIn>
          {children}
        </body>
      </html>
    </ClerkProvider>
  );
}
