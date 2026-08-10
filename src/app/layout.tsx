import type { Metadata, Viewport } from "next";
import { DM_Sans } from "next/font/google";
import { SITE } from "@/data/site";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.domain),
  title: {
    default: "Hopcity Brew.co | Hyderabad’s Largest Rooftop Microbrewery",
    template: "%s",
  },
  description:
    "Hopcity Brew.co — Hyderabad’s largest rooftop microbrewery at Sarath City Capital Mall. 8 fresh beers crafted in-house.",
  icons: {
    icon: [
      { url: "/brand/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/brand/favicon.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/brand/favicon.png",
    shortcut: "/brand/favicon-32.png",
  },
  openGraph: {
    siteName: SITE.name,
    type: "website",
    locale: "en_IN",
    images: ["/brand/hopcity-logo.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#000000",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${dmSans.variable} h-full`}>
      <body className="grain min-h-full font-sans antialiased">{children}</body>
    </html>
  );
}
