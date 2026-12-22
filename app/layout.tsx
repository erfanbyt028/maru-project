import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Vazirmatn } from "next/font/google";
import { headers } from "next/headers";
import { Assistant } from "@/components/Assistant";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/data/site";
import { CatalogProvider } from "@/lib/catalog";
import { getContent } from "@/lib/content";
import { CartProvider } from "@/lib/cart";
import "./globals.css";

const vazir = Vazirmatn({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-vazir",
  display: "swap",
});

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-display",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${site.name} | روغن صنعتی و گریس صنعتی`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.legalName,
  keywords: ["مارو", "ماروسپند", "ماروسپند صنعت", "روغن صنعتی", "گریس صنعتی"],
  icons: { icon: "/favicon.svg" },
  openGraph: {
    type: "website",
    locale: "fa_IR",
    siteName: site.name,
    title: `${site.name} | روغن صنعتی و گریس صنعتی`,
    description: site.description,
    images: [{ url: "/brand/barrel.jpg", alt: "بشکه روغن صنعتی با نشان مارو" }],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#081E3A",
  width: "device-width",
  initialScale: 1,
};

const themeScript = `(function(){try{var t=localStorage.getItem("maru-theme");if(t==="dark"){document.documentElement.classList.add("dark");}}catch(e){}})();`;

export const dynamic = "force-dynamic";

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const path = (await headers()).get("x-maru-path") ?? "";
  const admin = path.startsWith("/admin");
  const content = await Promise.resolve(getContent());

  return (
    <html lang="fa" dir="rtl" className={`${vazir.variable} ${display.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-screen flex-col">
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Organization",
            name: site.legalName,
            alternateName: [site.name, "ماروسپند"],
            url: siteUrl,
            description: site.description,
            telephone: site.phones,
          }}
        />
        <CatalogProvider products={content.products}>
          <CartProvider>
            {admin ? (
              children
            ) : (
              <>
                <Header />
                <main id="main" className="flex-1 pb-20 md:pb-0">
                  {children}
                </main>
                <Footer />
                <Assistant />
              </>
            )}
          </CartProvider>
        </CatalogProvider>
      </body>
    </html>
  );
}
