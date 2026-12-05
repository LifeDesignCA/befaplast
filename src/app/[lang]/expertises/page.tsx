import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { isValidLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { assetUrl } from "@/lib/assets";

export default async function ExpertisesPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();

  const dict = getDictionary(lang);

  return (
    <div className="flex flex-col">
      {/* Page Hero Banner */}
      <section className="bg-[#062019] text-white bg-blueprint-dark border-b border-white/10 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-mono font-semibold uppercase tracking-[0.18em] text-[#6EE7B7]">
            {dict.expertisePage.eyebrow}
          </p>
          <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight max-w-3xl">
            {dict.expertisePage.title}
          </h1>
          <p className="mt-4 text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed">
            {dict.expertisePage.subtitle}
          </p>
        </div>
      </section>

      {/* Detailed Process Sections */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
          {dict.expertise.pillars.map((pillar, index) => {
            const reversed = index % 2 === 1;
            return (
              <div
                key={pillar.id}
                id={pillar.id}
                className="scroll-mt-32 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
              >
                <div
                  className={`lg:col-span-6 ${
                    reversed ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-slate-200 shadow-lg bg-[#062019]">
                    <Image
                      src={assetUrl(pillar.image)}
                      alt={pillar.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                    <div className="absolute top-4 start-4 font-mono text-xs font-bold bg-[#059669] text-white px-3 py-1 rounded-md">
                      {pillar.number} · {pillar.tag}
                    </div>
                  </div>
                </div>

                <div
                  className={`lg:col-span-6 ${
                    reversed ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#059669]">
                    {pillar.tag}
                  </span>
                  <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#062019] tracking-tight">
                    {pillar.title}
                  </h2>
                  <p className="mt-4 text-slate-600 leading-relaxed">
                    {pillar.description}
                  </p>

                  <ul className="mt-6 space-y-3">
                    {pillar.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0 mt-1" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {pillar.materials.map((mat) => (
                      <span
                        key={mat}
                        dir="ltr"
                        className="rounded-md bg-slate-100 border border-slate-200 px-3 py-1 font-mono text-xs font-semibold text-[#062019]"
                      >
                        {mat}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Machine Park Capacity Strip */}
      <section className="py-16 bg-[#0B2C22] text-white border-y border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-mono font-semibold uppercase tracking-[0.18em] text-[#A3E635]">
              {dict.machinePark.eyebrow}
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-white">
              {dict.machinePark.title}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
              {dict.machinePark.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {dict.machinePark.specs.map((spec) => (
              <div
                key={spec.label}
                className="rounded-2xl bg-white/[0.04] border border-white/10 p-6"
              >
                <div className="flex items-baseline gap-2">
                  <span className="font-mono text-3xl font-extrabold text-white">
                    {spec.value}
                  </span>
                  <span className="font-mono text-xs font-semibold uppercase text-[#6EE7B7]">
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

      {/* Polymers Reference Table */}
      <section className="py-16 lg:py-24 bg-slate-50 border-y border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#062019] tracking-tight">
              {dict.expertisePage.materialsTableTitle}
            </h2>
            <p className="mt-3 text-slate-600 leading-relaxed">
              {dict.expertisePage.materialsTableSubtitle}
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
            <table className="w-full text-start border-collapse">
              <thead>
                <tr className="bg-[#062019] text-white text-xs font-mono uppercase tracking-wider">
                  <th className="py-4 px-5 text-start font-semibold">
                    {dict.expertisePage.tableHeaders.polymer}
                  </th>
                  <th className="py-4 px-5 text-start font-semibold">
                    {dict.expertisePage.tableHeaders.process}
                  </th>
                  <th className="py-4 px-5 text-start font-semibold">
                    {dict.expertisePage.tableHeaders.properties}
                  </th>
                  <th className="py-4 px-5 text-start font-semibold">
                    {dict.expertisePage.tableHeaders.applications}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {dict.expertisePage.materialsRows.map((row) => (
                  <tr key={row.polymer} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-4 px-5 font-mono font-bold text-[#047857] whitespace-nowrap">
                      {row.polymer}
                    </td>
                    <td className="py-4 px-5 font-medium text-[#062019] whitespace-nowrap">
                      {row.process}
                    </td>
                    <td className="py-4 px-5 text-slate-600">{row.properties}</td>
                    <td className="py-4 px-5 text-slate-700">{row.applications}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA Band */}
      <section className="py-16 bg-[#062019] text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#6EE7B7]">
              {dict.ctaBand.eyebrow}
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold">
              {dict.ctaBand.title}
            </h2>
            <p className="mt-2 text-slate-300 text-sm sm:text-base">
              {dict.ctaBand.subtitle}
            </p>
          </div>
          <Link
            href={`/${lang}/contact`}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#059669] hover:bg-[#047857] text-white px-6 py-3.5 text-sm font-semibold transition-colors shrink-0"
          >
            <span>{dict.ctaBand.primaryCta}</span>
            <ArrowRight className="w-4 h-4 rtl:rotate-180" />
          </Link>
        </div>
      </section>
    </div>
  );
}
