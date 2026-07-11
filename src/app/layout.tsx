import type { Metadata } from "next";
import "./globals.css";
import { GoogleAnalytics } from "@next/third-parties/google";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.epiceditiontours.com"),

  title: {
    default: "Epic Edition Tours",
    template: "%s | Epic Edition Tours",
  },

  description:
    "Epic Edition Tours is a tour and travel agency in Dharwad, Karnataka offering school trips, holiday packages and corporate tours to Mysore, Coorg, Hyderabad, Kerala and destinations across India.",

  keywords: [
    "Epic Edition Tours",
    "Epic Edition Tours Dharwad",
    "travel agency in Dharwad",
    "tour operators in Dharwad",
    "best travel agency in Dharwad",
    "tour packages from Dharwad",
    "school tour packages Karnataka",
    "school trips from Dharwad",
    "college tour packages Karnataka",
    "holiday packages from Dharwad",
    "corporate tours Karnataka",
    "Mysore tour package",
    "Coorg tour package",
    "Madikeri tour package",
    "Hyderabad tour package",
    "Kerala tour package",
    "Ramoji Film City tour package",
    "Wonderla tour package",
    "GRS Fantasy Park tour package",
    "Karnataka tour packages",
    "group tours Karnataka",
    "educational tours Karnataka",
  ],

  authors: [
    {
      name: "Epic Edition Tours",
    },
  ],

  creator: "Epic Edition Tours",
  publisher: "Epic Edition Tours",

  alternates: {
    canonical: "/",
  },

  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },

  openGraph: {
    title: "Epic Edition Tours | Trusted Travel Partner From Karnataka",
    description:
      "School trips, holiday packages and corporate tours from Dharwad, Karnataka.",
    url: "https://www.epiceditiontours.com",
    siteName: "Epic Edition Tours",
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary",
    title: "Epic Edition Tours | Tour & Travel Agency in Dharwad",
    description:
      "School trips, holiday packages and corporate tours from Dharwad, Karnataka.",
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

  category: "Travel",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",

    name: "Epic Edition Tours",

    url: "https://www.epiceditiontours.com",

    logo: "https://www.epiceditiontours.com/logo.png",

    description:
      "Tour and travel agency in Dharwad offering school trips, holiday packages and corporate tours across India.",

    telephone: "+91-8147868228",

    email: "epiceditiontours@gmail.com",

    address: {
      "@type": "PostalAddress",
      streetAddress: "Arogya Nagar, Tejaswi Nagar",
      addressLocality: "Dharwad",
      addressRegion: "Karnataka",
      postalCode: "580007",
      addressCountry: "IN",
    },

    areaServed: {
      "@type": "State",
      name: "Karnataka",
    },

    priceRange: "₹₹",
  };

  return (
    <html lang="en-IN">
      <body className="min-h-screen flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />

        {children}
      </body>
      <GoogleAnalytics gaId="G-K7QTX8SYCH" />
    </html>
  );
}