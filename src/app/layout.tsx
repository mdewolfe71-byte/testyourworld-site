import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Analytics } from "@vercel/analytics/next";
import JsonLd from "@/components/JsonLd";
import { organizationSchema, websiteSchema } from "@/lib/schema";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    default: "Test Your World — Know What You're Breathing",
    template: "%s | Test Your World",
  },
  // Fallback for any page without its own description.
  description:
    "Your HVAC filter captures what's floating in your air. Mail it to us and we test it for mold, allergens and particles. Results in 48 hours. No strangers in your home.",
  metadataBase: new URL(SITE_URL),
  // og:title / og:description (and the Twitter card's) are filled in from each
  // page's own title and description. The share image comes from
  // opengraph-image.tsx in this folder; a page can override it with its own.
  openGraph: {
    siteName: SITE_NAME,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
  // Google Search Console: set GOOGLE_SITE_VERIFICATION in Vercel to add the
  // google-site-verification meta tag. Left out when unset.
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/site.webmanifest",
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta name="theme-color" content="#0B1426" />
      </head>
      <body className="font-dm-sans text-navy bg-white antialiased">
        <JsonLd data={[organizationSchema, websiteSchema]} />
        <Header />
        <main>{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
