import type { Metadata, Viewport } from "next";
import Script from "next/script";
import FloatingMenu from "@/components/ui/FloatingMenu";
import "./globals.css";

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;
const HUBSPOT_PORTAL_ID = process.env.NEXT_PUBLIC_HUBSPOT_PORTAL_ID;

export const metadata: Metadata = {
  title: {
    default: "Tecnológico de Software | Tu futuro en tecnología",
    template: "%s | Tecnológico de Software",
  },
  description:
    "Formación integral con triple titulación, inteligencia artificial transversal, inglés técnico y habilidades de negocio.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://tecdesoftware.mx"),
  openGraph: {
    type: "website",
    locale: "es_MX",
    siteName: "Tecnológico de Software",
    title: "Tecnológico de Software | Tu futuro en tecnología",
    description:
      "Formación integral con triple titulación, inteligencia artificial transversal, inglés técnico y habilidades de negocio.",
    images: [{ url: "/shared/TecDeSw_Logo_White.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tecnológico de Software",
    description: "Tu futuro en tecnología comienza aquí.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        {/* ── Google Tag Manager ── */}
        {GTM_ID && (
          <>
            <Script
              id="gtm-script"
              strategy="afterInteractive"
              dangerouslySetInnerHTML={{
                __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`,
              }}
            />
            <noscript>
              <iframe
                src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
                height="0"
                width="0"
                style={{ display: "none", visibility: "hidden" }}
              />
            </noscript>
          </>
        )}

        {/* ── HubSpot Tracking ── */}
        {HUBSPOT_PORTAL_ID && (
          <Script
            id="hubspot-script"
            src={`//js.hs-scripts.com/${HUBSPOT_PORTAL_ID}.js`}
            strategy="lazyOnload"
          />
        )}

        {children}
        <FloatingMenu />
      </body>
    </html>
  );
}
