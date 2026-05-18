import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import Script from "next/script";
import {
  CookieNotification,
  GoogleAnalytics,
  PreviewListener,
  ScrollRestoration,
} from "@/components";
import Footer from "@/components/Footer";
import NavBarNavMenu from "@/components/NavBarNavMenu";
import NewsMarquee from "@/components/NewsMarquee";
import { NavMenuProvider, PageProvider } from "@/contexts";
import { GoogleTagManager } from "@next/third-parties/google";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { AxiomWebVitals } from "next-axiom";

const getServerSideUrl = () => {
  return process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:3000";
};

const HomeLayout = async ({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) => {
  const { locale } = await params;

  return (
    <NextIntlClientProvider>
      <html lang={locale} suppressHydrationWarning>
        <head>
          <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link
            rel="preconnect"
            href="https://fonts.gstatic.com"
            crossOrigin="anonymous"
          />
          <link
            href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap"
            rel="stylesheet"
          />
          <link
            href="/favicon.ico"
            rel="icon"
            type="image/x-icon"
            sizes="any"
          />
          <link href="/icon.svg" rel="icon" type="image/svg+xml" />
          <link
            href="/apple-touch-icon.png"
            rel="apple-touch-icon"
            sizes="125x125"
          />
          <GoogleAnalytics GA_MEASUREMENT_ID="G-D8QQY3624K" />
          <GoogleTagManager gtmId="GTM-MWZ5GB48" />
        </head>

        <body className="text-[16px] font-montserrat font-light text-dark">
          <PageProvider initialPage="">
            <NewsMarquee />
            <NavMenuProvider>
              <ScrollRestoration />
              <PreviewListener />
              <NavBarNavMenu />
              {children}
              <Footer />
              <CookieNotification />
            </NavMenuProvider>
          </PageProvider>
          <Analytics />
          <SpeedInsights />
          <Script
            id="structured-data"
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify([
                {
                  "@context": "https://schema.org",
                  "@type": "Organization",
                  url: "https://euphoriaacademy.com/",
                  name: "Euphoria Academy",
                  contactPoint: {
                    "@type": "ContactPoint",
                    telephone: "+31630428457",
                    contactType: "customer service",
                  },
                },
                {
                  "@context": "https://schema.org",
                  "@type": "Product",
                  name: "Salsa Dance Classes",
                  image:
                    "https://ocjigdlhyxzskgectcmf.supabase.co/storage/v1/object/public/files/Aldo-sofia._footwork.webp",
                  description:
                    "Join our salsa dance classes and learn from experienced instructors. Suitable for beginners and advanced dancers.",
                  brand: {
                    "@type": "Brand",
                    name: "Euphoria Academy",
                  },
                  offers: {
                    "@type": "Offer",
                    url: "https://euphoriaacademy.com/salsa-dance-classes",
                    priceCurrency: "EUR",
                    price: "18.00",
                    priceValidUntil: "2024-12-31",
                    itemCondition: "https://schema.org/NewCondition",
                    availability: "https://schema.org/InStock",
                    seller: {
                      "@type": "Organization",
                      name: "Euphoria Academy",
                    },
                  },
                  aggregateRating: {
                    "@type": "AggregateRating",
                    ratingValue: "22",
                    reviewCount: "15",
                  },
                  review: [
                    {
                      "@type": "Review",
                      author: {
                        "@type": "Person",
                        name: "Angelo",
                      },
                      datePublished: "2023-06-15",
                      description:
                        "Euphoria Dance Academy is een echt pareltje voor wie wil leren en groeien als salsadanser. De opvallende kwaliteit van de academie ligt in de uitzonderlijke en persoonlijke instructeurs.",
                      reviewRating: {
                        "@type": "Rating",
                        ratingValue: "5",
                        bestRating: "5",
                      },
                    },
                    {
                      "@type": "Review",
                      author: {
                        "@type": "Person",
                        name: "Dámaris",
                      },
                      datePublished: "2023-05-10",
                      description:
                        "De lessen bij Euphoria bieden een geweldige combinatie van techniek, choreografie en veel plezier. Zou Euphoria zeker aanbevelen aan iedereen die geïnteresseerd is in het leren (of verbeteren van hun) salsa of bachata!",
                      reviewRating: {
                        "@type": "Rating",
                        ratingValue: "5",
                        bestRating: "5",
                      },
                    },
                    {
                      "@type": "Review",
                      author: {
                        "@type": "Person",
                        name: "Magda Zag",
                      },
                      datePublished: "2023-05-05",
                      description:
                        "Euphoria is een fantastische en professionele dansschool waar talent en techniek elkaar ontmoeten. Ik vind het geweldig en raad het iedereen aan die zijn mambo-stijl wil ontwikkelen!",
                      reviewRating: {
                        "@type": "Rating",
                        ratingValue: "5",
                        bestRating: "5",
                      },
                    },
                    {
                      "@type": "Review",
                      author: {
                        "@type": "Person",
                        name: "Robert Cristian Dobrica",
                      },
                      datePublished: "2023-03-01",
                      description:
                        "Super vriendelijke sfeer en een geweldige faciliteit! Ik heb een geweldige eerste ervaring gehad. Absoluut een aanrader!",
                      reviewRating: {
                        "@type": "Rating",
                        ratingValue: "5",
                        bestRating: "5",
                      },
                    },
                    {
                      "@type": "Review",
                      author: {
                        "@type": "Person",
                        name: "Julia",
                      },
                      datePublished: "2022-06-15",
                      description:
                        "We hebben danslessen geboekt voor onze eerste dans voor onze bruiloft. Onze trainer Nerea heeft een hele mooie choreografie gemaakt en ze gaf goede adviezen over hoe we onze dansstijl konden verbeteren.",
                      reviewRating: {
                        "@type": "Rating",
                        ratingValue: "5",
                        bestRating: "5",
                      },
                    },
                    {
                      "@type": "Review",
                      author: {
                        "@type": "Person",
                        name: "Aleyna Osmalioglu",
                      },
                      datePublished: "2022-06-10",
                      description:
                        "Ik volg Salsa in 2 introductielessen. De lessen zijn zo leuk en leerzaam. Ook in het Engels. Bedankt Euphoria Dansacademie!",
                      reviewRating: {
                        "@type": "Rating",
                        ratingValue: "5",
                        bestRating: "5",
                      },
                    },
                    {
                      "@type": "Review",
                      author: {
                        "@type": "Person",
                        name: "Adi Zholkover",
                      },
                      datePublished: "2023-04-01",
                      description:
                        "Het meest professionele team van Amsterdam. Sterk aanbevolen!",
                      reviewRating: {
                        "@type": "Rating",
                        ratingValue: "5",
                        bestRating: "5",
                      },
                    },
                    {
                      "@type": "Review",
                      author: {
                        "@type": "Person",
                        name: "Mahdi Shabani",
                      },
                      datePublished: "2022-05-15",
                      description:
                        "De beste dansschool. Jose is de meest bescheiden leraar die je je kunt voorstellen en daarom is zijn kennis enorm.",
                      reviewRating: {
                        "@type": "Rating",
                        ratingValue: "5",
                        bestRating: "5",
                      },
                    },
                    {
                      "@type": "Review",
                      author: {
                        "@type": "Person",
                        name: "Silvia Sapienza",
                      },
                      datePublished: "2022-05-10",
                      description:
                        "Top mooie school, geweldige locatie en professionele dansers",
                      reviewRating: {
                        "@type": "Rating",
                        ratingValue: "5",
                        bestRating: "5",
                      },
                    },
                    {
                      "@type": "Review",
                      author: {
                        "@type": "Person",
                        name: "Aleksandra Mazur",
                      },
                      datePublished: "2022-05-05",
                      description: "Een geweldige school- en dansgemeenschap!",
                      reviewRating: {
                        "@type": "Rating",
                        ratingValue: "5",
                        bestRating: "5",
                      },
                    },
                  ],
                },
              ]),
            }}
          />
        </body>
      </html>
      <AxiomWebVitals />
    </NextIntlClientProvider>
  );
};

export const metadata: Metadata = {
  metadataBase: new URL(getServerSideUrl()),
};

export default HomeLayout;
