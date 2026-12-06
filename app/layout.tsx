import type { Metadata, Viewport } from "next";
import { Fraunces, Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import PillDock from "@/components/PillDock";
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
    "Tri Nguyen builds systems that stop bad data at the source. Service records: ServiceNow development at UCSD ITS, DevOps on the DataHub ML cluster, design engineering.",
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
      className={`${fraunces.variable} ${inter.variable} ${plex.variable}`}
    >
      <body className="min-h-full flex flex-col">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <div aria-hidden="true" className="marginalia-left">
          <p className="marginalia-text">
            The Registry — service records of Tri Nguyen
          </p>
        </div>
        <div aria-hidden="true" className="marginalia-right">
          <p className="marginalia-text">Filed in San Diego — est. 2026</p>
        </div>
        {children}
        <RouteStamp />
        <PillDock />
      </body>
    </html>
  );
}
