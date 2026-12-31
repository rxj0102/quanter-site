import type { Metadata } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import "./globals.css";

// Fonts are stored in the repository so a build never depends on a font download.
const mono = localFont({
  src: [
    { path: "./fonts/ibm-plex-mono-latin-400-normal.woff2", weight: "400" },
    { path: "./fonts/ibm-plex-mono-latin-500-normal.woff2", weight: "500" },
  ],
  variable: "--font-mono",
});
const sans = localFont({
  src: [
    { path: "./fonts/ibm-plex-sans-latin-400-normal.woff2", weight: "400" },
    { path: "./fonts/ibm-plex-sans-latin-500-normal.woff2", weight: "500" },
    { path: "./fonts/ibm-plex-sans-latin-600-normal.woff2", weight: "600" },
  ],
  variable: "--font-sans",
});
const serif = localFont({
  src: [
    { path: "./fonts/newsreader-latin-400-normal.woff2", weight: "400" },
    { path: "./fonts/newsreader-latin-500-normal.woff2", weight: "500" },
  ],
  variable: "--font-serif",
});

const title = "Quanter | When can you trust a backtest?";
const description =
  "Strategy and risk studies by Raj Jadhav: why each question was chosen, the data, the problems, the results and the limits. Research and paper trading only.";

export const metadata: Metadata = {
  metadataBase: new URL("https://quanter-site.vercel.app"),
  title,
  description,
  openGraph: { title, description, type: "website", siteName: "Quanter", images: ["/og.png"] },
  twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${mono.variable} ${sans.variable} ${serif.variable}`}>
      <body>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
