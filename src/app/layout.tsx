import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#090d16" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: "ZenKay Digital | Growth, Simplified.",
    template: "%s | ZenKay Digital",
  },
  description: "From websites and business tools to marketing, automation, and AI solutions, ZenKay Digital helps businesses build, scale, and simplify their digital presence.",
  keywords: [
    "Digital Agency",
    "Website Development",
    "AI Solutions",
    "Business Automation",
    "Digital Marketing",
    "SEO Services",
    "ZenKay Digital",
  ],
  authors: [{ name: "ZenKay Digital" }],
  creator: "ZenKay Digital",
  publisher: "ZenKay Digital",
  metadataBase: new URL("https://zenkaydigital.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://zenkaydigital.com",
    title: "ZenKay Digital | Growth, Simplified.",
    description: "From websites and business tools to marketing, automation, and AI solutions, ZenKay Digital helps businesses build, scale, and simplify their digital presence.",
    siteName: "ZenKay Digital",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "ZenKay Digital Agency",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ZenKay Digital | Growth, Simplified.",
    description: "From websites and business tools to marketing, automation, and AI solutions, ZenKay Digital helps businesses build, scale, and simplify their digital presence.",
    images: ["/images/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/images/logo.jfif",
    shortcut: "/images/logo.jfif",
    apple: "/images/logo.jfif",
  },
};

const jsonLdData = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "name": "ZenKay Digital",
  "image": "https://zenkaydigital.com/images/og-image.jpg",
  "@id": "https://zenkaydigital.com/#organization",
  "url": "https://zenkaydigital.com",
  "telephone": "+1-234-567-890",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "New York City",
    "addressLocality": "New York",
    "addressRegion": "NY",
    "postalCode": "10001",
    "addressCountry": "US"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 40.7128,
    "longitude": -74.0060
  },
  "priceRange": "$$",
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday"
    ],
    "opens": "09:00",
    "closes": "17:00"
  },
  "sameAs": [
    "https://www.linkedin.com/company/zenkay-digital",
    "https://www.instagram.com/zenkaydigital",
    "https://www.facebook.com/zenkaydigital"
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakartaSans.variable} scroll-smooth`} suppressHydrationWarning>
      <body className="font-sans antialiased bg-white text-slate-900 dark:bg-dark-bg dark:text-slate-100 min-h-screen flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdData) }}
        />
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
