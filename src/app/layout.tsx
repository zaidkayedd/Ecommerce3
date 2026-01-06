import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { StoreProvider } from "@/lib/store";
import LayoutWrapper from "@/components/LayoutWrapper";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "LuxeStore - Premium Products",
  description: "Your destination for premium products. Quality meets elegance in every item we offer.",
  keywords: ["ecommerce", "premium", "luxury", "products", "shopping"],
  authors: [{ name: "LuxeStore Team" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "LuxeStore - Premium Products",
    description: "Your destination for premium products.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground min-h-screen flex flex-col`}
      >
        <StoreProvider>
          <LayoutWrapper>
            {children}
          </LayoutWrapper>
          <Toaster />
        </StoreProvider>
      </body>
    </html>
  );
}
