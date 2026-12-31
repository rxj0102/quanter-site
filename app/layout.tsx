import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import "./globals.css";

// Fonts are stored in the repository so a build never depends on a font download.
const sans = localFont({
  src: "./fonts/archivo-variable.woff2",
  weight: "100 900",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
  variable: "--font-sans",
});
const serif = localFont({
  src: [
    { path: "./fonts/stix-two-text-latin-400-normal.woff2", weight: "400" },
    { path: "./fonts/stix-two-text-latin-400-italic.woff2", weight: "400", style: "italic" },
    { path: "./fonts/stix-two-text-latin-600-normal.woff2", weight: "600" },
  ],
  variable: "--font-serif",
});

const title = "Quanter | When can you trust a backtest?";
const description =
  "Quant research by Raj Jadhav. Six studies of trading and risk models, each tested on data the model had not seen, with the problems and limits written down.";

export const metadata: Metadata = {
  metadataBase: new URL("https://quanter-site.vercel.app"),
  title,
  description,
  openGraph: { title, description, type: "website", siteName: "Quanter", images: ["/og.png"] },
  twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
