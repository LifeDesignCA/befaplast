import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  Plus_Jakarta_Sans,
  Inter,
  JetBrains_Mono,
  Cairo,
} from "next/font/google";
import {
  locales,
  isValidLocale,
  isRtlLocale,
  type Locale,
} from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingQuickActions } from "@/components/FloatingQuickActions";
import "../globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-latin-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-latin-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-tech-mono",
  display: "swap",
});

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-arabic-sans",
  display: "swap",
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const resolvedLang: Locale = isValidLocale(lang) ? lang : "fr";
  const dict = getDictionary(resolvedLang);

  return {
    metadataBase: new URL("https://befaplast.com"),
    title: dict.meta.title,
    description: dict.meta.description,
    alternates: {
      languages: {
        fr: "/fr/",
        ar: "/ar/",
        en: "/en/",
      },
    },
    openGraph: {
      title: dict.meta.title,
      description: dict.meta.description,
      siteName: dict.meta.siteName,
      url: `https://befaplast.com/${resolvedLang}/`,
      images: [
        {
          url: "/images/factory-exterior.jpg",
          width: 1200,
          height: 675,
          alt: dict.meta.siteName,
        },
      ],
      locale: resolvedLang === "ar" ? "ar_MA" : resolvedLang === "en" ? "en_US" : "fr_MA",
      type: "website",
    },
  };
}

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;

  if (!isValidLocale(lang)) {
    notFound();
  }

  const dict = getDictionary(lang);
  const rtl = isRtlLocale(lang);

  return (
    <html
      lang={lang}
      dir={rtl ? "rtl" : "ltr"}
      className={`${plusJakarta.variable} ${inter.variable} ${jetbrainsMono.variable} ${cairo.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-slate-900 selection:bg-[#059669] selection:text-white">
        <Header lang={lang} dict={dict} />
        <main className="flex-1">{children}</main>
        <Footer lang={lang} dict={dict} />
        <FloatingQuickActions lang={lang} />
      </body>
    </html>
  );
}
