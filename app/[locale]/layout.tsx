import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import { ViewTransitions } from "next-view-transitions";
import { restaurant } from "@/lib/data";
import { routing } from "@/i18n/routing";
import "../globals.css";
import Navbar from "@/components/shared/navbar";
import Footer from "@/components/section/footer";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

// 🚀 Remplacement de `const metadata` par `generateMetadata`
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  // OPTIONNEL MAIS RECOMMANDÉ : Utiliser next-intl pour traduire le titre et la description
  // const t = await getTranslations({ locale, namespace: 'Metadata' });

  // N'oubliez pas de changer cette URL par votre vrai nom de domaine
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://indian-gourmet.nc";

  return {
    metadataBase: new URL(siteUrl),
    title: {
      template: `%s | ${restaurant.meta.name}`, // Donnera "Menu | Nom du Restaurant" sur d'autres pages
      default: restaurant.meta.name, // Titre par défaut pour la page d'accueil
    },
    description: restaurant.meta.description, // Idéalement : t('description')

    // SEO Multilingue crucial
    alternates: {
      canonical: `/${locale}`,
      languages: {
        fr: "/fr",
        en: "/en",
      },
    },

    // Pour un beau rendu lors du partage sur WhatsApp, Facebook, iMessage...
    openGraph: {
      title: restaurant.meta.name,
      description: restaurant.meta.description,
      url: `${siteUrl}/${locale}`,
      siteName: restaurant.meta.name,
      images: [
        {
          url: "/images/og-image.jpg", // Créez une image 1200x630px dans public/images/
          width: 1200,
          height: 630,
          alt: `Image de présentation de ${restaurant.meta.name}`,
        },
      ],
      locale: locale === "en" ? "en_US" : "fr_FR",
      type: "website",
    },
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as "fr" | "en")) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <ViewTransitions>
      {" "}
      {/* 👈 wrap autour de <html> */}
      <html
        lang={locale}
        className={`${playfair.variable} ${inter.variable}`}
        style={
          {
            "--color-primary": restaurant.meta.primaryColor,
            "--color-accent": restaurant.meta.accentColor,
          } as React.CSSProperties
        }
      >
        <body className="font-sans antialiased bg-black text-white">
          <NextIntlClientProvider messages={messages}>
            <Navbar />
            {children}
            <Footer />
          </NextIntlClientProvider>
        </body>
      </html>
    </ViewTransitions>
  );
}
