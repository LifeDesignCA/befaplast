import React from "react";
import Link from "next/link";
import { MapPin, Phone, Mail, Clock, ArrowUpRight } from "lucide-react";
import { locales, localeLabels, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";
import { BefaplastLogo } from "./BefaplastLogo";

interface FooterProps {
  lang: Locale;
  dict: Dictionary;
}

export function Footer({ lang, dict }: FooterProps) {
  return (
    <footer className="bg-[#062019] text-emerald-100/80 border-t border-emerald-400/15">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-emerald-400/15">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href={`/${lang}`} className="inline-block">
              <BefaplastLogo variant="light" />
            </Link>
            <p className="text-sm text-emerald-100/65 leading-relaxed max-w-sm">
              {dict.footer.description}
            </p>
            <div className="flex items-center gap-2 pt-1">
              {locales.map((loc) => (
                <Link
                  key={loc}
                  href={`/${loc}`}
                  className={`px-2.5 py-1 rounded text-xs font-medium border transition-colors ${
                    loc === lang
                      ? "bg-[#059669] text-white border-[#059669]"
                      : "border-emerald-300/20 text-emerald-100/70 hover:text-white hover:border-emerald-300/40"
                  }`}
                >
                  {localeLabels[loc].native}
                </Link>
              ))}
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-mono font-semibold uppercase tracking-widest text-white mb-4">
              {dict.footer.navigationTitle}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href={`/${lang}`}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  {dict.nav.home}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${lang}/expertises`}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  {dict.nav.expertise}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${lang}/produits`}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  {dict.nav.products}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${lang}/a-propos`}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  {dict.nav.about}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${lang}/contact`}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  {dict.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          {/* Processes Column */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-mono font-semibold uppercase tracking-widest text-white mb-4">
              {dict.footer.expertiseTitle}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {dict.expertise.pillars.map((pillar) => (
                <li key={pillar.id}>
                  <Link
                    href={`/${lang}/expertises#${pillar.id}`}
                    className="inline-flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors group"
                  >
                    <span>{pillar.title}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-mono font-semibold uppercase tracking-widest text-white mb-4">
              {dict.footer.contactTitle}
            </h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#34D399] shrink-0 mt-0.5" />
                <div className="space-y-1 text-xs leading-relaxed">
                  <p>
                    <span className="font-semibold text-white">
                      {dict.contactInfo.addressLabel} :
                    </span>{" "}
                    {dict.contactInfo.addressValue}
                  </p>
                  <p>
                    <span className="font-semibold text-white">
                      {dict.contactInfo.factoryLabel} :
                    </span>{" "}
                    {dict.contactInfo.factoryValue}
                  </p>
                </div>
              </li>
              <li className="text-xs font-mono text-emerald-200/80 ps-6" dir="ltr">
                {dict.contactInfo.iceLabel} : {dict.contactInfo.iceValue}
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#84CC16] shrink-0" />
                <a
                  href="tel:+212661518727"
                  dir="ltr"
                  className="hover:text-white transition-colors font-mono text-xs"
                >
                  {dict.contactInfo.phoneValue}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#34D399] shrink-0" />
                <a
                  href="mailto:befaplast@gmail.com"
                  dir="ltr"
                  className="hover:text-white transition-colors"
                >
                  {dict.contactInfo.emailValue}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                <span className="text-xs">{dict.topbar.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 {dict.footer.rights}</p>
          <div className="flex items-center gap-4">
            <span>{dict.footer.legal}</span>
            <span className="hidden sm:inline text-slate-700">|</span>
            <span className="text-slate-400">{dict.footer.madeInMorocco}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
