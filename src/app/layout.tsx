import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { StickyCta } from "@/components/StickyCta";
import { clinic } from "@/content/clinic";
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
  metadataBase: new URL("https://heart-care-bhagalpur.example"),
  title: {
    default: `${clinic.name} | Heart Care in Bhagalpur`,
    template: `%s | ${clinic.shortName}`,
  },
  description:
    "Heart Care – Dr. Pranav Kumar is a cardiology-focused clinic in Adampur, Bhagalpur with clear timings and contact information.",
  openGraph: {
    title: `${clinic.name} | Heart Care in Bhagalpur`,
    description:
      "Cardiology-focused clinic information for Adampur, Bhagalpur.",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/images/hero/heart-care-main.jpg",
        width: 1200,
        height: 900,
        alt: "Heart Care clinic photo",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full`}
    >
      <body className="flex min-h-full flex-col antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <StickyCta />
      </body>
    </html>
  );
}
