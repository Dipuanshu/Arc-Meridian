import { Cormorant_Garamond, Mulish } from "next/font/google";
import "./globals.css";

// Elegant high-contrast serif for headlines (the classical, editorial feel).
const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

// Clean humanist sans for body & UI.
const sans = Mulish({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://arcmeridian.com"),
  title: {
    default:
      "Arc Meridian — Wooden Handicrafts, Handloom & Food-Grade Packaging Exporter from India",
    template: "%s · Arc Meridian",
  },
  description:
    "Arc Meridian is an export-only maker of hand-carved wooden handicrafts, cotton & jute handloom homeware and custom-printed food-grade packaging in India. Supplier for importers, retailers and gifting brands worldwide. Request a quote by product code.",
  keywords: [
    "wooden handicrafts exporter India",
    "cotton rugs supplier for importers",
    "handloom homeware exporter",
    "food-grade paper packaging manufacturer India",
    "private label packaging India",
    "handicraft supplier for retailers",
    "jute rugs wholesale export",
  ],
  openGraph: {
    title:
      "Arc Meridian — Handicrafts, Handloom & Packaging Exporter from India",
    description:
      "Export-only. Hand-carved wooden decor, cotton & jute handloom and custom-printed food-grade packaging. Made to order for importers worldwide.",
    type: "website",
    locale: "en_US",
    siteName: "Arc Meridian",
    images: [{ url: "/images/animals.jpg", width: 1900, height: 1296 }],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
};

export const viewport = {
  themeColor: "#0b2a43",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <head>
        {/* Speed up the first Google Translate request */}
        <link rel="preconnect" href="https://translate.googleapis.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://translate.google.com" />
        <link rel="preconnect" href="https://www.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://translate.googleapis.com" />
      </head>
      <body>{children}</body>
    </html>
  );
}
