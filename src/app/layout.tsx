import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { Toaster } from "sonner";
import { ConsentAnalytics } from "@/components/privacy/ConsentAnalytics";
import { CookieBanner } from "@/components/privacy/CookieBanner";
import { getSiteUrl } from "@/lib/site-url";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  // Share images are linked by absolute URL, and without a base Next.js
  // points them at localhost or a preview deployment.
  metadataBase: getSiteUrl(),
  title: "Codetopia Community",
  description:
    "An open community where people in tech do real work together, reviewed by people who know the craft.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} antialiased min-h-screen bg-ink text-white flex flex-col overflow-x-hidden`}
      >
        <Toaster position="top-center" richColors theme="dark" />
        {children}
        <CookieBanner />
        <ConsentAnalytics />
      </body>
    </html>
  );
}
