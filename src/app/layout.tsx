import type { Metadata } from "next";
import { Inter, Manrope, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://example.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Sentury Tyres | International Tyre Products & B2B Enquiries",
  description:
    "Explore Sentury Tyres passenger car, SUV and van products. Discover tyre specifications and contact our international B2B enquiry channel for product and distribution enquiries.",
  keywords: [
    "Sentury Tyres",
    "Sentury passenger car tyres",
    "Sentury SUV tyres",
    "Sentury van tyres",
    "tyre distributor enquiries",
    "tyre wholesale enquiries",
    "international tyre business enquiries",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    title: "Sentury Tyres | International Tyre Products & B2B Enquiries",
    description:
      "Explore Sentury Tyres passenger car, SUV and van products. Discover tyre specifications and contact our international B2B enquiry channel for product and distribution enquiries.",
    siteName: "Sentury Tyres B2B Enquiries",
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "Sentury Tyres International B2B Product Portfolio and Enquiries",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sentury Tyres | International Tyre Products & B2B Enquiries",
    description:
      "Explore Sentury Tyres passenger car, SUV and van products and submit international B2B distribution or wholesale enquiries.",
    images: ["/images/og-image.png"],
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
      className={`${inter.variable} ${manrope.variable} ${plusJakarta.variable}`}
    >
      <body className="min-h-screen bg-white text-[#1a2230] antialiased selection:bg-[#fcdd18] selection:text-[#061c36]">
        {children}
      </body>
    </html>
  );
}
