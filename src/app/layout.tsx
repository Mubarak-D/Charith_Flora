import type { Metadata } from "next";
import { EB_Garamond, Fira_Sans, Noto_Sans_Sinhala } from "next/font/google";
import "./globals.css";

const ebGaramond = EB_Garamond({
  variable: "--font-eb-garamond",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const fira = Fira_Sans({
  variable: "--font-fira",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const sinhala = Noto_Sans_Sinhala({
  variable: "--font-sinhala",
  subsets: ["sinhala"],
  weight: ["400", "500", "600"],
  display: "swap",
});

// TODO(PLACEHOLDER): replace with the real deployed URL before launch.
const SITE_URL = "https://charith-flora.netlify.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Charith Flora | Fresh Flowers & Bouquets in Galle",
  description:
    "Fresh flowers for every occasion, delivered across Galle District. Bouquets, wedding car decor, garlands and baskets. Order in minutes on WhatsApp.",
  keywords:
    "florist Galle, fresh flowers Galle, bouquet delivery Galle, wedding car decoration Galle, Charith Flora, flower delivery Sri Lanka",
  openGraph: {
    type: "website",
    locale: "en_LK",
    url: SITE_URL,
    siteName: "Charith Flora",
    title: "Charith Flora | Fresh Flowers & Bouquets in Galle",
    description:
      "Fresh flowers for every occasion, delivered across Galle District. Order in minutes on WhatsApp.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Charith Flora | Fresh Flowers & Bouquets in Galle",
    description:
      "Fresh flowers for every occasion, delivered across Galle District. Order on WhatsApp.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${ebGaramond.variable} ${fira.variable} ${sinhala.variable} h-full`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
