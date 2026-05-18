import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import LenisProvider from "@/providers/LenisProvider";
import { BookingProvider } from "@/providers/BookingProvider";
import BookingModal from "@/components/BookingModal";


export const metadata: Metadata = {
  title: "The Haris Hustle — AI Automation Engineer",
  description:
    "I build production AI systems that ship — not just demos. Multi-Agent Systems, Voice AI, Workflow Automation. 30+ projects deployed across 6 countries.",
  keywords: [
    "AI automation",
    "n8n developer",
    "multi-agent systems",
    "voice AI",
    "workflow automation",
    "AI engineer Pakistan",
  ],
  openGraph: {
    title: "The Haris Hustle — AI Automation Engineer",
    description:
      "Production AI systems. 30+ deployed. 6 countries. 2 years building.",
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
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <meta name="theme-color" content="#09090b" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className={`${GeistSans.variable} ${GeistMono.variable} antialiased`} suppressHydrationWarning>
        <BookingProvider>
          <LenisProvider>{children}</LenisProvider>
          <BookingModal />
        </BookingProvider>
      </body>
    </html>
  );
}
