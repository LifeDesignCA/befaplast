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
      {/* HERO SECTION — VIBRANT EMERALD INDUSTRIAL */}
      <section className="relative bg-[#062019] text-white overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={assetUrl("/images/hero-facility.jpg")}
            alt={dict.meta.title}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#062019]/95 via-[#062019]/78 to-[#062019]/35 rtl:bg-gradient-to-l" />
          <div className="absolute inset-0 bg-blueprint-dark opacity-80" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-20 pb-24 lg:pt-28 lg:pb-32">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2.5 rounded-full bg-emerald-400/15 backdrop-blur-sm border border-emerald-300/30 px-4 py-1.5 text-xs font-mono tracking-wider text-emerald-100">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#A3E635] opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#84CC16]" />
              </span>
              <span>{dict.hero.badge}</span>
            </div>

            <h1 className="mt-6 text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight leading-[1.1] text-white">
              {dict.hero.titleLine1}{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6EE7B7] via-[#34D399] to-[#A3E635]">
                {dict.hero.titleHighlight}
              </span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-emerald-50/90 leading-relaxed max-w-2xl">
              {dict.hero.subtitle}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href={`/${lang}/contact`}
                className="inline-flex items-center gap-2.5 rounded-lg bg-[#10B981] hover:bg-[#059669] text-white px-6 py-3.5 text-sm sm:text-base font-semibold shadow-lg shadow-emerald-950/40 hover:-translate-y-0.5 transition-all"
              >
                <span>{dict.hero.primaryCta}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </Link>
              <Link
                href={`/${lang}/expertises`}
                className="inline-flex items-center gap-2.5 rounded-lg bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-emerald-200/30 text-white px-6 py-3.5 text-sm sm:text-base font-semibold transition-all"
              >
                <span>{dict.hero.secondaryCta}</span>
              </Link>
            </div>
          </div>

          {/* Integrated Industrial Metrics Strip */}
          <div className="mt-16 pt-10 border-t border-emerald-300/20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {dict.hero.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-xl bg-white/[0.06] hover:bg-white/[0.11] backdrop-blur-sm border border-emerald-300/20 p-5 transition-all"
              >
                <p className="font-mono text-2xl font-bold text-white tracking-tight">
                  {metric.value}
                </p>
                <p className="mt-1 text-sm font-semibold text-[#6EE7B7]">
                  {metric.label}
                </p>
                <p className="mt-1 text-xs text-emerald-100/75 leading-relaxed">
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
              <p className="text-xs font-mono font-semibold uppercase tracking-[0.18em] text-[#059669]">
                {dict.expertise.eyebrow}
              </p>
              <h2 className="mt-2.5 text-3xl sm:text-4xl font-extrabold text-[#062019] tracking-tight">
                {dict.expertise.title}
              </h2>
              <p className="mt-4 text-slate-600 leading-relaxed">
                {dict.expertise.subtitle}
              </p>
            </div>
            <Link
              href={`/${lang}/expertises`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#059669] hover:text-[#062019] transition-colors shrink-0"
            >
              <span>{dict.expertise.viewAll}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {dict.expertise.pillars.map((pillar) => (
              <div
                key={pillar.id}
                className="group rounded-2xl border border-emerald-900/10 bg-emerald-50/25 overflow-hidden flex flex-col hover:border-[#10B981]/60 hover:bg-white hover:-translate-y-1 hover:shadow-xl hover:shadow-emerald-950/10 transition-all duration-300"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#062019]">
                  <Image
                    src={assetUrl(pillar.image)}
                    alt={pillar.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#062019]/85 via-[#062019]/15 to-transparent" />
                  <div className="absolute top-4 start-4 font-mono text-xs font-bold bg-[#10B981] text-white px-2.5 py-1 rounded-md shadow-sm">
                    {pillar.number}
                  </div>
                  <div className="absolute bottom-4 start-4 end-4">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[#6EE7B7] font-semibold">
                      {pillar.tag}
                    </span>
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold text-[#062019] leading-snug">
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
                        <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 pt-4 border-t border-emerald-900/10 flex flex-wrap gap-1.5">
                    {pillar.materials.map((mat) => (
                      <span
                        key={mat}
                        dir="ltr"
                        className="rounded-md bg-emerald-50 border border-emerald-200/80 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#065F46]"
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
      <section className="py-20 lg:py-28 bg-[#F4FBF7] border-y border-emerald-900/10 bg-blueprint-light">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-mono font-semibold uppercase tracking-[0.18em] text-[#059669]">
                {dict.products.eyebrow}
              </p>
              <h2 className="mt-2.5 text-3xl sm:text-4xl font-extrabold text-[#062019] tracking-tight">
                {dict.products.title}
              </h2>
              <p className="mt-4 text-slate-600 leading-relaxed">
                {dict.products.subtitle}
              </p>
            </div>
            <Link
              href={`/${lang}/produits`}
              className="inline-flex items-center gap-2 rounded-lg border border-emerald-700/25 bg-white hover:border-[#059669] hover:text-[#059669] text-[#062019] px-4 py-2.5 text-sm font-semibold transition-colors shrink-0"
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
            <p className="text-xs font-mono font-semibold uppercase tracking-[0.18em] text-[#059669]">
              {dict.sectors.eyebrow}
            </p>
            <h2 className="mt-2.5 text-3xl sm:text-4xl font-extrabold text-[#062019] tracking-tight">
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
                  className="rounded-2xl border border-emerald-900/10 p-6 bg-white hover:border-[#10B981]/60 hover:-translate-y-1 hover:shadow-lg hover:shadow-emerald-950/10 transition-all flex flex-col"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#062019] to-[#0E4434] text-white flex items-center justify-center mb-5 shadow-sm">
                    <Icon className="w-6 h-6 text-[#6EE7B7]" />
                  </div>
                  <h3 className="text-lg font-bold text-[#062019] leading-snug">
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
                        <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] shrink-0" />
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
      <section className="py-20 lg:py-28 bg-[#062019] text-white bg-blueprint-dark">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-14">
            <p className="text-xs font-mono font-semibold uppercase tracking-[0.18em] text-[#6EE7B7]">
              {dict.process.eyebrow}
            </p>
            <h2 className="mt-2.5 text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              {dict.process.title}
            </h2>
            <p className="mt-4 text-emerald-100/80 leading-relaxed">
              {dict.process.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {dict.process.steps.map((step) => (
              <div
                key={step.number}
                className="relative rounded-2xl bg-white/[0.05] border border-emerald-300/15 p-6 hover:border-[#34D399]/60 hover:bg-white/[0.08] transition-all"
              >
                <div className="flex items-center justify-between mb-5">
                  <span className="font-mono text-2xl font-bold text-[#34D399]">
                    {step.number}
                  </span>
                  <span className="h-px flex-1 mx-4 bg-emerald-300/25" />
                </div>
                <h3 className="text-lg font-bold text-white">{step.title}</h3>
                <p className="mt-2.5 text-sm text-emerald-100/80 leading-relaxed">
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
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-emerald-900/10 shadow-lg">
                <Image
                  src={assetUrl("/images/quality-sustainability.jpg")}
                  alt={dict.quality.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>

              {/* Polymers Quick Strip */}
              <div className="mt-6 rounded-2xl bg-[#F4FBF7] border border-emerald-900/10 p-5">
                <p className="text-xs font-mono font-semibold uppercase tracking-wider text-[#065F46] mb-3.5">
                  {dict.quality.polymersTitle}
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {dict.quality.polymers.map((poly) => (
                    <div
                      key={poly.code}
                      className="rounded-lg bg-white border border-emerald-900/10 p-2.5"
                    >
                      <p
                        dir="ltr"
                        className="font-mono text-xs font-bold text-[#059669]"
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
              <p className="text-xs font-mono font-semibold uppercase tracking-[0.18em] text-[#059669]">
                {dict.quality.eyebrow}
              </p>
              <h2 className="mt-2.5 text-3xl sm:text-4xl font-extrabold text-[#062019] tracking-tight">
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
                      className="flex items-start gap-4 rounded-xl border border-emerald-900/10 bg-[#F4FBF7] p-5"
                    >
                      <div className="w-11 h-11 rounded-xl bg-emerald-100 border border-emerald-200 flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5 text-[#047857]" />
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-[#062019]">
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
      <section className="py-20 bg-[#0B2C22] text-white border-y border-emerald-400/15 bg-blueprint-dark">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-mono font-semibold uppercase tracking-[0.18em] text-[#A3E635]">
              {dict.machinePark.eyebrow}
            </p>
            <h2 className="mt-2.5 text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              {dict.machinePark.title}
            </h2>
            <p className="mt-4 text-emerald-100/80 leading-relaxed">
              {dict.machinePark.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {dict.machinePark.specs.map((spec) => (
              <div
                key={spec.label}
                className="rounded-2xl bg-white/[0.05] border border-emerald-300/20 p-6 flex flex-col hover:border-[#34D399]/60 transition-colors"
              >
                <div className="flex items-baseline gap-2">
                  <span className="font-mono text-3xl font-extrabold text-white tracking-tight">
                    {spec.value}
                  </span>
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#6EE7B7]">
                    {spec.unit}
                  </span>
                </div>
                <h3 className="mt-3 text-base font-bold text-white">
                  {spec.label}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-emerald-100/80 leading-relaxed">
                  {spec.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY BEFAPLAST / MOROCCAN INDUSTRIAL ADVANTAGE */}
      <section className="py-20 bg-[#F4FBF7] border-t border-emerald-900/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-mono font-semibold uppercase tracking-[0.18em] text-[#059669]">
              {dict.advantage.eyebrow}
            </p>
            <h2 className="mt-2.5 text-3xl sm:text-4xl font-extrabold text-[#062019] tracking-tight">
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
                  className="rounded-2xl bg-white border border-emerald-900/10 p-6 shadow-xs hover:border-[#10B981]/60 hover:-translate-y-0.5 transition-all"
                >
                  <div className="w-10 h-10 rounded-lg bg-emerald-50 text-[#059669] flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-[#062019] leading-snug">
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
      <section id="devis" className="py-20 lg:py-28 bg-white border-t border-emerald-900/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-mono font-semibold uppercase tracking-[0.18em] text-[#059669]">
              {dict.quoteForm.eyebrow}
            </p>
            <h2 className="mt-2.5 text-3xl sm:text-4xl font-extrabold text-[#062019] tracking-tight">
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
                  <div className="h-[460px] rounded-2xl bg-emerald-50/40 border border-emerald-900/10 animate-pulse" />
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
