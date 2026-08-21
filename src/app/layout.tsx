import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#391959",
};

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://jamunsoap.com"),
  title: {
    default: "Jadui Jamun Soap | Natural Tan Removal & Glowing Skin Herbal Bath Bar",
    template: "%s | Jadui Jamun Soap",
  },
  description:
    "Jadui Jamun Soap — 100% natural handmade herbal soap with Jamun, Mysore Sandalwood, Goat Milk, and Rice. Naturally removes sun tan, controls acne, and gives glowing, soft skin without harmful chemicals.",
  keywords: [
    "Jadui Jamun Soap",
    "Jamun soap for skin",
    "natural tan removal soap",
    "acne control soap India",
    "sandalwood goat milk soap",
    "rice extract exfoliating soap",
    "handmade herbal soap",
    "chemical-free natural bath soap",
    "organic glowing skin soap",
    "best soap for hyperpigmentation",
    "paraben free sulphate free soap",
    "Ayurvedic body soap",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Jadui Jamun Soap | 100% Natural Tan Removal & Acne Defense Soap",
    description: "Handcrafted herbal antioxidant soap with pure Jamun, Sandalwood, Goat Milk & Rice. Deep cleansing, tan removal, and long-lasting glow.",
    url: "https://jamunsoap.com",
    siteName: "Jadui Jamun",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?q=80&w=1200&h=630&auto=format&fit=crop",
        width: 1200,
        height: 630,
        alt: "Jadui Jamun Pure Antioxidant Skincare Soap",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jadui Jamun Soap | Pure Antioxidant Skincare",
    description: "100% natural, chemical-free, antioxidant-rich skincare handcrafted with Jamun, Sandalwood, Goat Milk, and Rice.",
    images: ["https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?q=80&w=1200&h=630&auto=format&fit=crop"],
  },
};

import { RootProviders } from "@/components/layout/RootProviders";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfairDisplay.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body 
        className="min-h-full flex flex-col selection:bg-[var(--jamun-lilac)] selection:text-[var(--jamun-midnight)]"
        suppressHydrationWarning
      >
        <RootProviders>
          <Navbar />
          <main className="w-full flex flex-col overflow-x-hidden pt-[88px] sm:pt-[96px]">{children}</main>
          <Footer />
        </RootProviders>
      </body>
    </html>
  );
}
