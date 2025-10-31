import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "My Learning Hub – Enterprise LMS",
  description:
    "A professional, scalable learning management system for modern cohorts. Build, deliver, and monetize learning experiences.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen bg-[radial-gradient(circle_at_top,_rgba(14,165,233,0.15),_transparent_45%),_radial-gradient(circle_at_bottom,_rgba(59,130,246,0.12),_transparent_45%)] antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
