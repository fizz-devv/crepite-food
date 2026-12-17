import type { Metadata, Viewport } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileBar } from "@/components/MobileBar";
import { CREPITE, SITE_URL } from "@/lib/crepite-data";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#641E28",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${CREPITE.name} (${CREPITE.brandAlt}) — Food-Truck Crêpes, Galettes & Traiteur à Rennes / Betton (35)`,
    template: `%s | ${CREPITE.name}`,
  },
  description:
    "Crépite (Crépite Food) à Rennes & Betton : food-truck de crêpes et galettes originales maison avec produits frais et locaux. Tournée midi Rennes, Cesson-Sévigné, Saint-Grégoire & traiteur privatisations mariages, entreprises et anniversaires en Ille-et-Vilaine.",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "/",
    siteName: `${CREPITE.name} (${CREPITE.brandAlt})`,
    title: `${CREPITE.name} — Crêpes, Galettes Maison & Traiteur à Rennes (35)`,
    description:
      "Food-truck artisanal et prestations traiteur (cocktails dînatoires, plateaux apéro, goûters sucrés) en Ille-et-Vilaine. Note Google 4,8/5 (24 avis).",
    images: [
      {
        url: "/images/melinda-crepite.webp",
        width: 770,
        height: 513,
        alt: `Mélinda devant le food-truck ${CREPITE.name} à Rennes`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${CREPITE.name} — Food-Truck Crêpes & Traiteur à Rennes / Betton`,
    description:
      "Crêpes & galettes originales maison, tournée midi en région rennaise et privatisations mariages / entreprises (4,8/5 · 24 avis Google).",
    images: ["/images/melinda-crepite.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600&family=DM+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="flex min-h-screen flex-col bg-linen font-sans text-bilig antialiased selection:bg-wheat selection:text-bilig">
        <Header />
        <div className="flex flex-1 flex-col">{children}</div>
        <Footer />
        <MobileBar />
      </body>
    </html>
  );
}
