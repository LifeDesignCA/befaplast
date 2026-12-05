import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  Building2,
  ShieldCheck,
  Zap,
  Handshake,
  Recycle,
} from "lucide-react";
import { isValidLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { assetUrl } from "@/lib/assets";

const valueIcons = [ShieldCheck, Zap, Handshake, Recycle];

export default async function AboutPage({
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
            {dict.aboutPage.eyebrow}
          </p>
          <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight max-w-3xl">
            {dict.aboutPage.title}
          </h1>
          <p className="mt-4 text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed">
            {dict.aboutPage.subtitle}
          </p>
        </div>
      </section>

      {/* Story + Identity Sheet */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#062019]">
              {dict.aboutPage.storyTitle}
            </h2>
            {dict.aboutPage.storyParagraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="text-slate-600 text-base leading-relaxed"
              >
                {paragraph}
              </p>
            ))}

            <div className="pt-4">
              <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-slate-200 shadow-md">
                <Image
                  src={assetUrl("/images/hero-facility.jpg")}
                  alt={dict.aboutPage.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-[#062019] text-white flex items-center justify-center">
                  <Building2 className="w-5 h-5 text-[#6EE7B7]" />
                </div>
                <h3 className="text-lg font-bold text-[#062019]">
                  {dict.aboutPage.identityTitle}
                </h3>
              </div>

              <dl className="divide-y divide-slate-200/80">
                {dict.aboutPage.identityItems.map((item) => (
                  <div key={item.label} className="py-3.5 first:pt-0 last:pb-0">
                    <dt className="text-xs font-mono uppercase tracking-wider text-slate-500">
                      {item.label}
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-[#062019]">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="rounded-2xl bg-[#062019] text-white p-6 sm:p-8">
              <p className="text-xs font-mono uppercase tracking-wider text-[#6EE7B7]">
                {dict.ctaBand.eyebrow}
              </p>
              <h3 className="mt-2 text-xl font-bold">{dict.ctaBand.title}</h3>
              <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                {dict.ctaBand.subtitle}
              </p>
              <Link
                href={`/${lang}/contact`}
                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#059669] hover:bg-[#047857] text-white px-5 py-2.5 text-sm font-semibold transition-colors"
              >
                <span>{dict.ctaBand.primaryCta}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 lg:py-24 bg-slate-50 border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#062019] mb-10">
            {dict.aboutPage.valuesTitle}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {dict.aboutPage.values.map((val, idx) => {
              const Icon = valueIcons[idx] ?? ShieldCheck;
              return (
                <div
                  key={val.title}
                  className="rounded-2xl bg-white border border-slate-200 p-6"
                >
                  <div className="w-11 h-11 rounded-xl bg-emerald-50 text-[#047857] flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-[#062019]">
                    {val.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {val.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
