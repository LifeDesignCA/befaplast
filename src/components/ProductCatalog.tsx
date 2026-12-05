"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Layers } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Dictionary, ProductCategoryKey } from "@/i18n/types";
import { assetUrl } from "@/lib/assets";

interface ProductCatalogProps {
  lang: Locale;
  dict: Dictionary;
  limit?: number;
}

const categoryOrder: ProductCategoryKey[] = [
  "all",
  "injection",
  "thermoforming",
  "packaging",
  "custom",
];

export function ProductCatalog({ lang, dict, limit }: ProductCatalogProps) {
  const [activeCategory, setActiveCategory] =
    useState<ProductCategoryKey>("all");

  const filtered =
    activeCategory === "all"
      ? dict.products.items
      : dict.products.items.filter((item) => item.category === activeCategory);

  const displayed = limit ? filtered.slice(0, limit) : filtered;

  return (
    <div>
      {/* Filter Pills */}
      <div className="flex flex-wrap items-center gap-2 mb-10">
        {categoryOrder.map((cat) => {
          const active = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all border cursor-pointer ${
                active
                  ? "bg-[#059669] text-white border-[#059669] shadow-sm shadow-emerald-900/15"
                  : "bg-white text-slate-700 border-emerald-900/15 hover:border-[#10B981] hover:bg-emerald-50/60"
              }`}
            >
              {dict.products.categories[cat]}
            </button>
          );
        })}
      </div>

      {/* Product Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {displayed.map((product) => (
          <article
            key={product.id}
            className="group bg-white rounded-2xl border border-slate-200/90 overflow-hidden flex flex-col hover:border-[#10B981]/70 hover:-translate-y-1 hover:shadow-xl hover:shadow-emerald-950/10 transition-all duration-300"
          >
            {/* Visual */}
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#062019]">
              <Image
                src={assetUrl(product.image)}
                alt={product.name}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#062019]/80 via-[#062019]/10 to-transparent" />
              <div className="absolute top-3.5 start-3.5 inline-flex items-center gap-1.5 rounded-md bg-[#062019]/85 backdrop-blur-sm border border-emerald-300/25 px-2.5 py-1 text-[11px] font-mono text-white">
                <Layers className="w-3 h-3 text-[#34D399]" />
                <span>{product.process}</span>
              </div>
              <div className="absolute bottom-3.5 start-3.5 end-3.5 flex flex-wrap gap-1.5">
                {product.polymers.map((poly) => (
                  <span
                    key={poly}
                    dir="ltr"
                    className="rounded bg-white/95 text-[#062019] px-2 py-0.5 font-mono text-[10.5px] font-semibold tracking-tight"
                  >
                    {poly}
                  </span>
                ))}
              </div>
            </div>

            {/* Content */}
            <div className="p-6 flex-1 flex flex-col">
              <p className="text-xs font-mono uppercase tracking-wider text-[#059669] font-semibold">
                {product.subtitle}
              </p>
              <h3 className="mt-1.5 text-lg font-bold text-[#062019] leading-snug">
                {product.name}
              </h3>
              <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                {product.description}
              </p>

              <ul className="mt-4 pt-4 border-t border-slate-100 space-y-2 flex-1">
                {product.specs.map((spec) => (
                  <li
                    key={spec}
                    className="flex items-start gap-2 text-xs text-slate-600 leading-relaxed"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981] shrink-0 mt-0.5" />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 pt-4 border-t border-slate-100">
                <Link
                  href={`/${lang}/contact?produit=${encodeURIComponent(
                    product.name
                  )}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#062019] group-hover:text-[#059669] transition-colors"
                >
                  <span>{dict.products.requestQuoteForProduct}</span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 transition-transform" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
