import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Instrument_Serif, Figtree } from "next/font/google";
import Script from "next/script";
import {
  getOrganizationSchema,
  getWebsiteSchema,
  jsonLdScript,
} from "@/lib/schema";
import ScrollToTop from "@/components/ScrollToTop";
import GoogleTranslate from "@/components/GoogleTranslate";
import MetaPixel from "@/components/MetaPixel";
import { GoogleAnalytics } from "@next/third-parties/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-instrument",
});

const figtree = Figtree({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
  variable: "--font-figtree",
});

export const metadata: Metadata = {
  title: {
    default: "ES Tu Casa Inmobiliaria - El Salvador",
    template: "%s | ES Tu Casa Inmobiliaria",
  },
  description:
    "Asesoría inmobiliaria en El Salvador. Propiedades destacadas, acompañamiento completo y red de compradores para salvadoreños aquí y en el extranjero.",
  keywords: [
    "inmobiliaria el salvador",
    "casas en venta el salvador",
    "propiedades el salvador",
    "casas san salvador",
    "casas la libertad",
    "terrenos el salvador",
    "diáspora salvadoreña",
    "hermano lejano",
    "es tu casa inmobiliaria",
    "surf city inversión",
    "antiguo cuscatlán casas",
    "santa tecla propiedades",
  ],
  authors: [{ name: "Mario Rivas" }, { name: "Carlos Díaz" }],
  creator: "ES Tu Casa Inmobiliaria",
  publisher: "ES Tu Casa Inmobiliaria",
  metadataBase: new URL("https://estucasasv.com"),
  
  openGraph: {
    title: "ES Tu Casa Inmobiliaria - El Salvador",
    description:
      "Asesoría inmobiliaria desde El Salvador. Propiedades destacadas, acompañamiento completo y red de compradores - aquí y en el extranjero.",
    url: "https://estucasasv.com",
    siteName: "ES Tu Casa Inmobiliaria",
    locale: "es_SV",
    type: "website",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "ES Tu Casa Inmobiliaria",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ES Tu Casa Inmobiliaria - El Salvador",
    description:
      "Asesoría inmobiliaria desde El Salvador. Propiedades destacadas y acompañamiento completo.",
    images: ["/logo.png"],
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
  category: "real estate",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const organizationSchema = getOrganizationSchema();
  const websiteSchema = getWebsiteSchema();

  return (
    <html
      lang="es-SV"
      className={`${instrumentSerif.variable} ${figtree.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={jsonLdScript(organizationSchema)}
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={jsonLdScript(websiteSchema)}
        />
      </head>

      <body className="antialiased">
        {children}
        <ScrollToTop />
        <GoogleTranslate />
        <GoogleAnalytics gaId="G-MBVDNPVR62" />

        {/* Google Ads (etiqueta de conversión) */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-608784098"
          strategy="afterInteractive"
        />
        <Script id="google-ads" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-608784098');
          `}
        </Script>

        {/* Píxel de Meta (PageView + Contact en clics de WhatsApp) */}
        <MetaPixel />

        {/* Vercel Web Analytics */}
        <Analytics />
      </body>
    </html>
  );
}