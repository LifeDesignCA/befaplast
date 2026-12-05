import React, { Suspense } from "react";
import { notFound } from "next/navigation";
import { isValidLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { QuoteForm } from "@/components/QuoteForm";
import { ContactInfoCard } from "@/components/ContactInfoCard";

export default async function ContactPage({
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
            {dict.contactPage.eyebrow}
          </p>
          <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight max-w-3xl">
            {dict.contactPage.title}
          </h1>
          <p className="mt-4 text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed">
            {dict.contactPage.subtitle}
          </p>
        </div>
      </section>

      {/* Form + Coordinates */}
      <section className="py-16 lg:py-24 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="h-[520px] rounded-2xl bg-white border border-slate-200 animate-pulse" />
              }
            >
              <QuoteForm dict={dict} />
            </Suspense>
          </div>
          <div className="lg:col-span-5">
            <ContactInfoCard dict={dict} />
          </div>
        </div>
      </section>
    </div>
  );
}
