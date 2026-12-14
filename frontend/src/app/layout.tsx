import type { Metadata, Viewport } from "next";
import AnalyticsTracker from "@/components/AnalyticsTracker";
import CookieConsent from "@/components/CookieConsent";
import { LanguageProvider } from "@/lib/i18n";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://sanjanahr.com"),
  title: "Sanjana International - Work in Japan",
  description:
    "Recruiting Licence (RL-711). Your trusted recruitment partner for skilled professionals, technical specialists, and workforce solutions across international markets.",
  alternates: { canonical: "/" },
  manifest: "/manifest.webmanifest",
  openGraph: {
    title: "Sanjana International - Work in Japan",
    description:
      "Government-licensed recruitment partner (RL-711, OTIT BGD000036) connecting skilled Bangladeshi talent with Japanese employers.",
    url: "https://sanjanahr.com/",
    siteName: "Sanjana International",
    images: [{ url: "/images/talent-bridge.webp", width: 1400, height: 933, alt: "Sanjana International" }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sanjana International - Work in Japan",
    description:
      "Government-licensed recruitment partner (RL-711, OTIT BGD000036) for Bangladesh–Japan workforce mobility.",
    images: ["/images/talent-bridge.webp"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#cc0a2f",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Jost:ital,wght@0,100..900;1,100..900&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "M/S Sanjana International",
              url: "https://sanjanahr.com",
              logo: "https://sanjanahr.com/logo/logo.webp",
              email: "info@sanjanahr.com",
              telephone: "+8801901850573",
              address: [
                {
                  "@type": "PostalAddress",
                  streetAddress: "Shatabdi Center, 292 Inner Circular Road, 6-G (6th Floor), Fakirapool",
                  addressLocality: "Dhaka",
                  postalCode: "1000",
                  addressCountry: "BD",
                },
                {
                  "@type": "PostalAddress",
                  streetAddress: "433 Soft Town Aoyama, 3-1-24 Jingumae, Shibuya-ku",
                  addressLocality: "Tokyo",
                  postalCode: "150-0001",
                  addressCountry: "JP",
                },
              ],
            }),
          }}
        />
        <script
          async
          src="https://www.googletagmanager.com/gtm.js?id=GTM-PNN9GLHC"
        />
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-KTPKWCH2H4"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-KTPKWCH2H4');`,
          }}
        />
        {/* Meta Pixel Code (Sanjana International RL-711) */}
        <script
          dangerouslySetInnerHTML={{
            __html: `!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
window.__sanjanaInitPageViewId='PageView_'+Date.now()+'_'+Math.random().toString(36).slice(2,9);
fbq('set','autoConfig',false,'1708388337297926');
fbq('init','1708388337297926');
fbq('track','PageView',{},{eventID:window.__sanjanaInitPageViewId});`,
          }}
        />
        <noscript>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=1708388337297926&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
        {/* End Meta Pixel Code */}
      </head>
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-white text-[#171717] overflow-x-hidden"
      >
        <LanguageProvider>
          <AnalyticsTracker />
          {children}
          <CookieConsent />
        </LanguageProvider>
      </body>
    </html>
  );
}
