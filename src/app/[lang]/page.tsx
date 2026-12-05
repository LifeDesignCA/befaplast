import React, { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  Factory,
  Package,
  Cpu,
  Sprout,
  ShieldCheck,
  Recycle,
  Award,
  Layers,
  MapPin,
  Gauge,
  Users,
} from "lucide-react";
import { isValidLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { ProductCatalog } from "@/components/ProductCatalog";
import { QuoteForm } from "@/components/QuoteForm";
import { ContactInfoCard } from "@/components/ContactInfoCard";
import { assetUrl } from "@/lib/assets";

const sectorIcons = {
  industry: Factory,
  packaging: Package,
  automotive: Cpu,
  agro: Sprout,
} as const;

const qualityIcons = [ShieldCheck, Award, Recycle];
const advantageIcons = [Layers, MapPin, Gauge, Users];

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();

  const dict = getDictionary(lang);

  return (
    <div className="flex flex-col">
      {/* HERO SECTION */}
      <section className="relative bg-[#0A1628] text-white overflow-hidden">
        {/* Background Industrial Facility Visual */}
        <div className="absolute inset-0">
          <Image
            src={assetUrl("/images/hero-facility.jpg")}
            alt={dict.meta.title}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A1628] via-[#0A1628]/88 to-[#0A1628]/55 rtl:bg-gradient-to-l" />
          <div className="absolute inset-0 bg-blueprint-dark opacity-70" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-20 pb-24 lg:pt-28 lg:pb-32">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/15 px-4 py-1.5 text-xs font-mono tracking-wider text-blue-200">
              <span className="w-2 h-2 rounded-full bg-[#EA580C]" />
              <span>{dict.hero.badge}</span>
            </div>

            <h1 className="mt-6 text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight leading-[1.1] text-white">
              {dict.hero.titleLine1}{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#60A5FA] to-[#3B82F6]">
                {dict.hero.titleHighlight}
              </span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
              {dict.hero.subtitle}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href={`/${lang}/contact`}
                className="inline-flex items-center gap-2.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white px-6 py-3.5 text-sm sm:text-base font-semibold shadow-lg shadow-blue-900/30 transition-all"
              >
                <span>{dict.hero.primaryCta}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </Link>
              <Link
                href={`/${lang}/expertises`}
                className="inline-flex items-center gap-2.5 rounded-lg bg-white/10 hover:bg-white/15 backdrop-blur-sm border border-white/20 text-white px-6 py-3.5 text-sm sm:text-base font-semibold transition-all"
              >
                <span>{dict.hero.secondaryCta}</span>
              </Link>
            </div>
          </div>

          {/* Integrated Industrial Metrics Strip */}
          <div className="mt-16 pt-10 border-t border-white/15 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {dict.hero.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-xl bg-white/[0.04] backdrop-blur-sm border border-white/10 p-5"
              >
                <p className="font-mono text-2xl font-bold text-white tracking-tight">
                  {metric.value}
                </p>
                <p className="mt-1 text-sm font-semibold text-blue-300">
                  {metric.label}
                </p>
                <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                  {metric.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CORE EXPERTISE PILLARS (INJECTION + THERMOFORMING + ENGINEERING) */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="text-xs font-mono font-semibold uppercase tracking-[0.18em] text-[#2563EB]">
                {dict.expertise.eyebrow}
              </p>
              <h2 className="mt-2.5 text-3xl sm:text-4xl font-extrabold text-[#0A1628] tracking-tight">
                {dict.expertise.title}
              </h2>
              <p className="mt-4 text-slate-600 leading-relaxed">
                {dict.expertise.subtitle}
              </p>
            </div>
            <Link
              href={`/${lang}/expertises`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1D4ED8] hover:text-[#0A1628] transition-colors shrink-0"
            >
              <span>{dict.expertise.viewAll}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {dict.expertise.pillars.map((pillar) => (
              <div
                key={pillar.id}
                className="group rounded-2xl border border-slate-200 bg-slate-50/40 overflow-hidden flex flex-col hover:border-[#2563EB]/40 hover:bg-white hover:shadow-xl hover:shadow-slate-900/5 transition-all duration-300"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0A1628]">
                  <Image
                    src={assetUrl(pillar.image)}
                    alt={pillar.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628]/85 via-[#0A1628]/20 to-transparent" />
                  <div className="absolute top-4 start-4 font-mono text-xs font-bold bg-[#2563EB] text-white px-2.5 py-1 rounded-md">
                    {pillar.number}
                  </div>
                  <div className="absolute bottom-4 start-4 end-4">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-blue-200 font-semibold">
                      {pillar.tag}
                    </span>
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold text-[#0A1628] leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                    {pillar.description}
                  </p>

                  <ul className="mt-5 space-y-2.5 flex-1">
                    {pillar.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-xs sm:text-[13px] text-slate-700 leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 pt-4 border-t border-slate-200/80 flex flex-wrap gap-1.5">
                    {pillar.materials.map((mat) => (
                      <span
                        key={mat}
                        dir="ltr"
                        className="rounded-md bg-slate-100 border border-slate-200/80 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-700"
                      >
                        {mat}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTERACTIVE PRODUCT CATALOG PREVIEW */}
      <section className="py-20 lg:py-28 bg-slate-50 border-y border-slate-200/80 bg-blueprint-light">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-mono font-semibold uppercase tracking-[0.18em] text-[#2563EB]">
                {dict.products.eyebrow}
              </p>
              <h2 className="mt-2.5 text-3xl sm:text-4xl font-extrabold text-[#0A1628] tracking-tight">
                {dict.products.title}
              </h2>
              <p className="mt-4 text-slate-600 leading-relaxed">
                {dict.products.subtitle}
              </p>
            </div>
            <Link
              href={`/${lang}/produits`}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white hover:border-[#0A1628] text-[#0A1628] px-4 py-2.5 text-sm font-semibold transition-colors shrink-0"
            >
              <span>{dict.products.viewCatalog}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </Link>
          </div>

          <ProductCatalog lang={lang} dict={dict} />
        </div>
      </section>

      {/* TARGET INDUSTRIAL SECTORS */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-14">
            <p className="text-xs font-mono font-semibold uppercase tracking-[0.18em] text-[#2563EB]">
              {dict.sectors.eyebrow}
            </p>
            <h2 className="mt-2.5 text-3xl sm:text-4xl font-extrabold text-[#0A1628] tracking-tight">
              {dict.sectors.title}
            </h2>
            <p className="mt-4 text-slate-600 leading-relaxed">
              {dict.sectors.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {dict.sectors.items.map((sector) => {
              const Icon =
                sectorIcons[sector.id as keyof typeof sectorIcons] ?? Factory;
              return (
                <div
                  key={sector.id}
                  className="rounded-2xl border border-slate-200 p-6 bg-white hover:border-[#2563EB]/50 hover:shadow-lg hover:shadow-slate-900/5 transition-all flex flex-col"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#0A1628] text-white flex items-center justify-center mb-5">
                    <Icon className="w-6 h-6 text-[#60A5FA]" />
                  </div>
                  <h3 className="text-lg font-bold text-[#0A1628] leading-snug">
                    {sector.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed flex-1">
                    {sector.description}
                  </p>
                  <ul className="mt-5 pt-4 border-t border-slate-100 space-y-1.5">
                    {sector.applications.map((app) => (
                      <li
                        key={app}
                        className="flex items-center gap-2 text-xs font-medium text-slate-700"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#EA580C] shrink-0" />
                        <span>{app}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4-STEP INDUSTRIAL WORKFLOW */}
      <section className="py-20 lg:py-28 bg-[#0A1628] text-white bg-blueprint-dark">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-14">
            <p className="text-xs font-mono font-semibold uppercase tracking-[0.18em] text-[#60A5FA]">
              {dict.process.eyebrow}
            </p>
            <h2 className="mt-2.5 text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              {dict.process.title}
            </h2>
            <p className="mt-4 text-slate-300 leading-relaxed">
              {dict.process.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {dict.process.steps.map((step) => (
              <div
                key={step.number}
                className="relative rounded-2xl bg-white/[0.04] border border-white/10 p-6 hover:border-[#3B82F6]/50 transition-colors"
              >
                <div className="flex items-center justify-between mb-5">
                  <span className="font-mono text-2xl font-bold text-[#3B82F6]">
                    {step.number}
                  </span>
                  <span className="h-px flex-1 mx-4 bg-white/15" />
                </div>
                <h3 className="text-lg font-bold text-white">{step.title}</h3>
                <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* QUALITY, POLYMERS & SUSTAINABILITY */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Editorial Visual */}
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-slate-200 shadow-lg">
                <Image
                  src={assetUrl("/images/quality-sustainability.jpg")}
                  alt={dict.quality.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>

              {/* Polymers Quick Strip */}
              <div className="mt-6 rounded-2xl bg-slate-50 border border-slate-200 p-5">
                <p className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-500 mb-3.5">
                  {dict.quality.polymersTitle}
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {dict.quality.polymers.map((poly) => (
                    <div
                      key={poly.code}
                      className="rounded-lg bg-white border border-slate-200/80 p-2.5"
                    >
                      <p
                        dir="ltr"
                        className="font-mono text-xs font-bold text-[#1D4ED8]"
                      >
                        {poly.code}
                      </p>
                      <p className="mt-0.5 text-[11px] text-slate-600 leading-snug">
                        {poly.use}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="lg:col-span-7">
              <p className="text-xs font-mono font-semibold uppercase tracking-[0.18em] text-[#2563EB]">
                {dict.quality.eyebrow}
              </p>
              <h2 className="mt-2.5 text-3xl sm:text-4xl font-extrabold text-[#0A1628] tracking-tight">
                {dict.quality.title}
              </h2>
              <p className="mt-4 text-slate-600 leading-relaxed">
                {dict.quality.subtitle}
              </p>

              <div className="mt-8 space-y-5">
                {dict.quality.commitments.map((item, idx) => {
                  const Icon = qualityIcons[idx] ?? ShieldCheck;
                  return (
                    <div
                      key={item.title}
                      className="flex items-start gap-4 rounded-xl border border-slate-200/90 bg-slate-50/50 p-5"
                    >
                      <div className="w-11 h-11 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5 text-[#1D4ED8]" />
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-[#0A1628]">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MACHINE PARK & INDUSTRIAL CAPACITY */}
      <section className="py-20 bg-[#0F1E36] text-white border-y border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-mono font-semibold uppercase tracking-[0.18em] text-[#EA580C]">
              {dict.machinePark.eyebrow}
            </p>
            <h2 className="mt-2.5 text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              {dict.machinePark.title}
            </h2>
            <p className="mt-4 text-slate-300 leading-relaxed">
              {dict.machinePark.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {dict.machinePark.specs.map((spec) => (
              <div
                key={spec.label}
                className="rounded-2xl bg-white/[0.04] border border-white/10 p-6 flex flex-col"
              >
                <div className="flex items-baseline gap-2">
                  <span className="font-mono text-3xl font-extrabold text-white tracking-tight">
                    {spec.value}
                  </span>
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#60A5FA]">
                    {spec.unit}
                  </span>
                </div>
                <h3 className="mt-3 text-base font-bold text-white">
                  {spec.label}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {spec.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY BEFAPLAST / MOROCCAN INDUSTRIAL ADVANTAGE */}
      <section className="py-20 bg-slate-50 border-t border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-mono font-semibold uppercase tracking-[0.18em] text-[#2563EB]">
              {dict.advantage.eyebrow}
            </p>
            <h2 className="mt-2.5 text-3xl sm:text-4xl font-extrabold text-[#0A1628] tracking-tight">
              {dict.advantage.title}
            </h2>
            <p className="mt-4 text-slate-600 leading-relaxed">
              {dict.advantage.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {dict.advantage.cards.map((card, idx) => {
              const Icon = advantageIcons[idx] ?? Layers;
              return (
                <div
                  key={card.title}
                  className="rounded-2xl bg-white border border-slate-200 p-6 shadow-xs"
                >
                  <div className="w-10 h-10 rounded-lg bg-blue-50 text-[#1D4ED8] flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-[#0A1628] leading-snug">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {card.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* B2B QUOTE REQUEST & CONTACT SECTION */}
      <section id="devis" className="py-20 lg:py-28 bg-white border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-mono font-semibold uppercase tracking-[0.18em] text-[#EA580C]">
              {dict.quoteForm.eyebrow}
            </p>
            <h2 className="mt-2.5 text-3xl sm:text-4xl font-extrabold text-[#0A1628] tracking-tight">
              {dict.quoteForm.title}
            </h2>
            <p className="mt-3 text-slate-600 leading-relaxed">
              {dict.quoteForm.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="h-[460px] rounded-2xl bg-slate-50 border border-slate-200 animate-pulse" />
                }
              >
                <QuoteForm dict={dict} />
              </Suspense>
            </div>
            <div className="lg:col-span-5">
              <ContactInfoCard dict={dict} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
