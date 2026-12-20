import type { Metadata, Viewport } from "next";
import AnalyticsTracker from "@/components/AnalyticsTracker";
import CookieConsent from "@/components/CookieConsent";
import { LanguageProvider } from "@/lib/i18n";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://sanjanahr.com"),
  title: "Sanjana International (RL-711) | Sending Organization in Bangladesh & Global Staffing Agency",
  description:
    "M/S Sanjana International (RL-711, OTIT BGD000036) is a government-licensed sending organization in Bangladesh (BD) and international staffing & recruiting agency supplying skilled workers to Japan and worldwide.",
  keywords: [
    "sending organization",
    "sending organization in bd",
    "sending organization in bangladesh",
    "best sending organization in bangladesh",
    "sending organization in world",
    "OTIT approved sending organization",
    "SSW sending organization bangladesh",
    "TITP sending organization bangladesh",
    "staffing and recruiting company",
    "staffing and recruiting agency",
    "manpower recruiting agency in bangladesh",
    "overseas recruitment agency dhaka",
    "japan work visa agency bangladesh",
    "Sanjana International",
    "Sanjana HR",
    "RL-711",
    "BGD000036",
  ],
  alternates: { canonical: "/" },
  manifest: "/manifest.webmanifest",
  openGraph: {
    title: "Sanjana International (RL-711) | Sending Organization in Bangladesh & Staffing Agency",
    description:
      "OTIT-approved sending organization in Bangladesh (BGD000036) and global staffing & recruiting partner connecting skilled talent with Japan and international employers.",
    url: "https://sanjanahr.com/",
    siteName: "Sanjana International",
    images: [{ url: "/images/talent-bridge.webp", width: 1400, height: 933, alt: "Sanjana International" }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sanjana International (RL-711) | Sending Organization in Bangladesh",
    description:
      "Government-licensed sending organization (RL-711, OTIT BGD000036) and staffing & recruiting agency for Japan and global markets.",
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
            __html: JSON.stringify([
              {
                "@context": "https://schema.org",
                "@type": ["Organization", "EmploymentAgency"],
                "@id": "https://sanjanahr.com/#organization",
                identifier: [
                  { "@type": "PropertyValue", name: "Recruiting Licence", value: "RL-711" },
                  { "@type": "PropertyValue", name: "OTIT Sending Organization ID", value: "BGD000036" },
                ],
                knowsAbout: ["Specified Skilled Worker (SSW) Japan", "Technical Intern Training Program (TITP)", "Overseas recruitment from Bangladesh", "Japanese language training (JLPT/JFT)"],
                contactPoint: [
                  { "@type": "ContactPoint", contactType: "customer service", telephone: "+8801901850573", email: "info@sanjanahr.com", availableLanguage: ["en", "bn", "ja"] },
                ],
                name: "M/S Sanjana International",
                alternateName: ["Sanjana International", "Sanjana HR", "RL-711 Sending Organization"],
                url: "https://sanjanahr.com",
                logo: "https://sanjanahr.com/logo/logo.webp",
                email: "info@sanjanahr.com",
                telephone: "+8801901850573",
                description:
                  "OTIT-approved Sending Organization in Bangladesh (BGD000036, Recruiting Licence RL-711) and international staffing & recruiting agency connecting skilled workers to Japan and global employers.",
                areaServed: ["JP", "BD", "Worldwide"],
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
              },
              {
                "@context": "https://schema.org",
                "@type": "WebSite",
                "@id": "https://sanjanahr.com/#website",
                url: "https://sanjanahr.com/",
                name: "Sanjana International",
                inLanguage: ["en", "ja"],
                publisher: { "@id": "https://sanjanahr.com/#organization" },
              },
              {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                mainEntity: [
                  {
                    "@type": "Question",
                    name: "Is Sanjana International an OTIT-approved Sending Organization in Bangladesh?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "Yes. M/S Sanjana International operates under Bangladesh Government Recruiting Licence RL-711 and is an official OTIT-approved Sending Organization (BGD000036) for Japan SSW and TITP programs.",
                    },
                  },
                  {
                    "@type": "Question",
                    name: "What staffing and recruiting services does Sanjana International provide?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "As a full-service international staffing and recruiting agency, we provide candidate sourcing, technical trade testing, Japanese language training (JLPT/JFT), medical coordination, COE/visa documentation, and ethical overseas deployment.",
                    },
                  },
                  {
                    "@type": "Question",
                    name: "Which industries can Japanese and global employers hire for?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "Employers can recruit pre-screened Bangladeshi professionals in Construction, Nursing Care, Manufacturing, Agriculture, Food Processing, Automobile Maintenance, Building Cleaning, Hospitality, and IT & Engineering.",
                    },
                  },
                ],
              },
            ]),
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
