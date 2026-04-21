import type { Metadata } from "next";
import { Inter, Instrument_Serif } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const instrument = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Platinum Air Repair LLC | 24/7 HVAC Service in Ellabell, GA",
  description:
    "Family-owned HVAC repair and installation serving Bryan, Chatham & Bulloch counties. 25+ years experience, 24/7 emergency dispatch. Community Hero discounts available.",
  keywords: [
    "HVAC repair Ellabell GA",
    "air conditioning repair Bryan County",
    "heating repair Chatham County",
    "24/7 HVAC emergency service",
    "Platinum Air Repair",
  ],
  openGraph: {
    title: "Platinum Air Repair LLC | 24/7 HVAC Service",
    description:
      "Honest, lasting heating and cooling repairs for Southeast Georgia. 25+ years experience.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${instrument.variable}`}>
      <body>{children}</body>
    </html>
  );
}
