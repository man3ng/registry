import type { Metadata, Viewport } from "next";
import { Fraunces, Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import PillDock from "@/components/PillDock";
import EffectsSwitch from "@/components/EffectsSwitch";
import RouteStamp from "@/components/RouteStamp";

const fraunces = Fraunces({
  subsets: ["latin"],
  axes: ["opsz", "SOFT", "WONK"],
  variable: "--font-fraunces",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plex = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Tri Nguyen — The Registry",
  description:
    "Tri Nguyen — ServiceNow developer at UCSD ITS. Bad data doesn't get past me: validated enterprise forms, vulnerability-scanning pipelines, design engineering.",
};

export const viewport: Viewport = {
  themeColor: "#f4eee1",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${fraunces.variable} ${inter.variable} ${plex.variable}`}
    >
      <body className="min-h-full flex flex-col">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <div aria-hidden="true" className="marginalia-left" />
        <div aria-hidden="true" className="marginalia-right" />
        <div aria-hidden="true" className="crop-mark crop-tl" />
        <div aria-hidden="true" className="crop-mark crop-tr" />
        <div aria-hidden="true" className="crop-mark crop-bl" />
        <div aria-hidden="true" className="crop-mark crop-br" />
        {children}
        <RouteStamp />
        <EffectsSwitch />
        <PillDock />
      </body>
    </html>
  );
}
