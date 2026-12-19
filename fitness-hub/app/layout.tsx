import type { Metadata, Viewport } from "next";
import "@fontsource-variable/archivo/wdth.css";
import "./globals.css";
import { ReservationProvider } from "@/components/ReservationProvider";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Fitness Hub | Founding Member Presale. Grand Opening January 2027",
  description:
    "Train. Transform. Thrive. Lock in your Fitness Hub Founding Member presale rate before doors open in January 2027. Monthly RM 99, Annual RM 999, Couples RM 1,499.",
  openGraph: {
    title: "Fitness Hub | Founding Member Presale",
    description: "Grand Opening January 2027. Limited presale spots. Train. Transform. Thrive.",
    images: [{ url: "/images/launch-poster.jpg", width: 854, height: 1280, alt: "Fitness Hub presale poster" }],
    locale: "en_MY",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#09090B",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-MY">
      <body>
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}.reveal-clip{clip-path:none!important}.reveal-clip img{transform:none!important}.reveal h2{clip-path:none!important;transform:none!important}`}</style>
        </noscript>
        <ReservationProvider>
          {children}
          <FloatingWhatsApp />
        </ReservationProvider>
      </body>
    </html>
  );
}
