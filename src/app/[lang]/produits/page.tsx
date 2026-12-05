import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Wrench } from "lucide-react";
import { isValidLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { ProductCatalog } from "@/components/ProductCatalog";

export default async function ProductsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();

  const dict = getDictionary(lang);

  return (
    <div className="flex flex-col">
      {/* Page Header */}
      <section className="bg-[#062019] text-white bg-blueprint-dark border-b border-white/10 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-mono font-semibold uppercase tracking-[0.18em] text-[#6EE7B7]">
            {dict.productsPage.eyebrow}
          </p>
          <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight max-w-3xl">
            {dict.productsPage.title}
          </h1>
          <p className="mt-4 text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed">
            {dict.productsPage.subtitle}
          </p>
        </div>
      </section>

      {/* Filterable Catalog */}
      <section className="py-16 lg:py-24 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ProductCatalog lang={lang} dict={dict} />

          {/* Custom OEM Banner */}
          <div className="mt-16 rounded-2xl bg-[#062019] text-white p-8 sm:p-10 bg-blueprint-dark border border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="flex items-start gap-4 max-w-2xl">
              <div className="w-12 h-12 rounded-xl bg-[#059669]/20 border border-[#34D399]/40 flex items-center justify-center shrink-0">
                <Wrench className="w-6 h-6 text-[#6EE7B7]" />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold">
                  {dict.productsPage.customBannerTitle}
                </h2>
                <p className="mt-2 text-sm sm:text-base text-slate-300 leading-relaxed">
                  {dict.productsPage.customBannerText}
                </p>
              </div>
            </div>
            <Link
              href={`/${lang}/contact`}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#059669] hover:bg-[#047857] text-white px-6 py-3.5 text-sm font-semibold transition-colors shrink-0"
            >
              <span>{dict.productsPage.customBannerCta}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
