import type { Metadata, Viewport } from "next";
import { bebasNeue, barlow, barlowCondensed } from "@/lib/fonts";
import PWARegister from "@/components/PWARegister";
import { Providers } from "@/components/providers";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.speededgeautocare.lk"),
  applicationName: "Speed Edge Auto Care",
  title: {
    default:
      "Speed Edge Auto Care | Professional Car Service & Repairs in Sri Lanka",
    template: "%s | Speed Edge Auto Care",
  },
  description:
    "Speed Edge Auto Care offers expert car servicing, repairs, AC maintenance, body paint, wheel alignment and more in Colombo, Sri Lanka. Trusted by hundreds of vehicle owners. Book your appointment today.",
  keywords: [
    "car service Sri Lanka",
    "auto repair Sri Lanka",
    "vehicle maintenance Colombo",
    "car workshop Sri Lanka",
    "body paint repair",
    "wheel alignment Sri Lanka",
    "AC repair car Sri Lanka",
    "car wash Sri Lanka",
    "Speed Edge Auto Care",
    "periodic maintenance",
  ],
  authors: [{ name: "Speed Edge Auto Care" }],
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    url: "https://www.speededgeautocare.lk",
    title: "Speed Edge Auto Care | Expert Car Service in Sri Lanka",
    description:
      "Professional car servicing, repairs, and auto care solutions in Colombo, Sri Lanka. Fast, reliable, and affordable.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Speed Edge Auto Care — Professional Car Service in Sri Lanka",
      },
    ],
    siteName: "Speed Edge Auto Care",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Speed Edge Auto Care | Expert Car Service in Sri Lanka",
    description:
      "Professional car servicing, repairs, and auto care solutions in Sri Lanka.",
    images: ["/og-image.jpg"],
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Speed Edge Auto Care",
  },
  formatDetection: {
    telephone: false,
  },
  alternates: {
    canonical: "https://www.speededgeautocare.lk",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#090909",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${bebasNeue.variable} ${barlow.variable} ${barlowCondensed.variable}`}
    >
      <head>
        <meta charSet="utf-8" />
        <meta httpEquiv="x-ua-compatible" content="IE=edge" />
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* Capture beforeinstallprompt before React mounts so we never miss it */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.__pwaPrompt = null;
              window.addEventListener('beforeinstallprompt', function(e) {
                e.preventDefault();
                window.__pwaPrompt = e;
                if (typeof window.__pwaPromptCallback === 'function') {
                  window.__pwaPromptCallback(e);
                }
              });
              window.addEventListener('appinstalled', function() {
                window.__pwaPrompt = null;
                window.__pwaInstalled = true;
                if (typeof window.__pwaInstalledCallback === 'function') {
                  window.__pwaInstalledCallback();
                }
              });
            `,
          }}
        />
      </head>
      <body className="font-body antialiased" style={{ background: "var(--bg-base)", color: "var(--text-white)" }}>
        <PWARegister />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
