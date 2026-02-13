import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/ui/Navbar";

// 1. Configure the Local Font (Gopher)
const gopher = localFont({
  src: [
    {
      path: "./fonts/fonnts.com-Gopher_Regular.otf", // Make sure file name matches exactly
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/fonnts.com-Gopher_Bold.otf", 
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-gopher", // We will use this variable in Tailwind
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dr. Maya Reynolds | Holistic Therapy",
  description: "Compassionate therapy for anxiety and stress relief.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${gopher.variable} font-sans antialiased`}>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
