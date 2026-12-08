import type { Metadata, Viewport } from "next";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import "@fontsource/poppins/700.css";
import "@fontsource/poppins/800.css";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileDock } from "@/components/MobileDock";
import { PwaPrompt } from "@/components/PwaPrompt";
import { ScrollProgressBar } from "@/components/ScrollParallax";
import { SITE_INFO } from "@/data/site";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1322" },
  ],
};

const SITE_DESCRIPTION =
  "27 sistem untuk sekolah, pesantren, yayasan, dan perusahaan yang masih berjalan hari ini. Sistem custom, infrastruktur server, hardware, AI, dan pelatihan staf dalam satu kemitraan IT yang bisa Anda buka dan uji sendiri.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_INFO.contact.website),
  title: `${SITE_INFO.brand} — ${SITE_INFO.tagline.id}`,
  description: SITE_DESCRIPTION,
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    title: "DSKR IT",
    statusBarStyle: "default",
  },
  openGraph: {
    title: `${SITE_INFO.brand} — ${SITE_INFO.tagline.id}`,
    description: SITE_DESCRIPTION,
    images: ["/og-dskr.png"],
    type: "website",
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/icons/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body className="min-h-dvh bg-background text-foreground antialiased">
        <Providers>
          <ScrollProgressBar />
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-brand focus:px-3 focus:py-2 focus:text-xs focus:font-semibold focus:text-brand-foreground"
          >
            Skip to main content
          </a>
          <Header />
          <div className="mx-auto flex min-h-dvh w-[calc(100%-16px)] max-w-[1280px] flex-col overflow-x-clip border-x border-hairline sm:w-[calc(100%-24px)]">
            <main id="main" className="flex flex-1 flex-col min-w-0">
              {children}
            </main>
          </div>
          <Footer />
          <MobileDock />
          <PwaPrompt />
        </Providers>
      </body>
    </html>
  );
}
