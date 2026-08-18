import type { Metadata } from "next";
import { Oswald, DM_Sans } from "next/font/google";
import "./globals.css";

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Fry N Fry Chicken | Crispy Fried Chicken in Chennai",
  description:
    "Experience the crispy crunch and golden perfection of freshly fried chicken at Fry N Fry Chicken, Chennai. Authentic flavours, whole chicken, wings, tenders and more.",
  keywords: [
    "fried chicken Chennai",
    "chicken wings Chennai",
    "fried chicken takeaway",
    "chicken tenders",
    "ghee rice Chennai",
    "best fried chicken Chennai",
    "Fry N Fry Chicken",
  ],
  authors: [{ name: "Fry N Fry Chicken" }],
  openGraph: {
    title: "Fry N Fry Chicken | Crispy. Bold. Unforgettable.",
    description:
      "Authentic crispy fried chicken in Chennai. Freshly fried whole chicken, wings, tenders and more.",
    url: "https://frynfrychicken.com",
    siteName: "Fry N Fry Chicken",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Fry N Fry Chicken | Crispy. Bold. Unforgettable.",
    description:
      "Authentic crispy fried chicken in Chennai. Freshly fried whole chicken, wings, tenders and more.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: "Fry N Fry Chicken",
  description:
    "Indulge in the authentic flavors of Chennai with Fry N Fry Chicken. Experience the crispy crunch and golden perfection of freshly fried chicken.",
  image: "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=1600&h=900&fit=crop&q=80",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Metro Junction, 8th Ave, Zaffarkhanpet",
    addressLocality: "Chennai",
    addressRegion: "Tamil Nadu",
    postalCode: "600083",
    addressCountry: "IN",
  },
  telephone: "+919791070607",
  priceRange: "₹1–200",
  servesCuisine: "Fried Chicken",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "83",
  },
  openingHours: "Mo-Su 00:00-02:00",
  geo: {
    "@type": "GeoCoordinates",
    latitude: "13.0067",
    longitude: "80.2097",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${oswald.variable} ${dmSans.variable} font-body bg-brand-black text-brand-cream antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
