"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  MapPin,
  Clock,
  Phone,
  Menu,
  X,
  ArrowRight,
  Globe,
} from "lucide-react";
import { locales, localeLabels, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";
import { BefaplastLogo } from "./BefaplastLogo";

interface HeaderProps {
  lang: Locale;
  dict: Dictionary;
}

export function Header({ lang, dict }: HeaderProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: `/${lang}`, label: dict.nav.home, exact: true },
    { href: `/${lang}/expertises`, label: dict.nav.expertise, exact: false },
    { href: `/${lang}/produits`, label: dict.nav.products, exact: false },
    { href: `/${lang}/a-propos`, label: dict.nav.about, exact: false },
    { href: `/${lang}/contact`, label: dict.nav.contact, exact: false },
  ];

  const getLocaleHref = (targetLocale: Locale) => {
    if (!pathname) return `/${targetLocale}`;
    const segments = pathname.split("/");
    if (segments.length > 1 && locales.includes(segments[1] as Locale)) {
      segments[1] = targetLocale;
      return segments.join("/") || `/${targetLocale}`;
    }
    return `/${targetLocale}`;
  };

  const isActive = (href: string, exact: boolean) => {
    if (!pathname) return false;
    if (exact) return pathname === href || pathname === `${href}/`;
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/90">
      {/* Top Industrial Utility Bar */}
      <div className="bg-[#062019] text-emerald-100/80 text-xs border-b border-emerald-400/15">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-5 overflow-hidden">
            <span className="inline-flex items-center gap-1.5 truncate">
              <MapPin className="w-3.5 h-3.5 text-[#34D399] shrink-0" />
              <span className="truncate">{dict.topbar.location}</span>
            </span>
            <span className="hidden md:inline-flex items-center gap-1.5 text-emerald-200/60">
              <Clock className="w-3.5 h-3.5 text-emerald-400/60 shrink-0" />
              <span>{dict.topbar.hours}</span>
            </span>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <a
              href="tel:+212523324890"
              dir="ltr"
              className="hidden sm:inline-flex items-center gap-1.5 text-emerald-50 hover:text-white transition-colors font-mono text-[11px]"
            >
              <Phone className="w-3 h-3 text-[#84CC16]" />
              {dict.contactInfo.phoneValue}
            </a>

            {/* Trilingual Switcher */}
            <div
              className="inline-flex items-center rounded-md bg-white/5 p-0.5 border border-emerald-300/15"
              aria-label="Language switcher"
            >
              <Globe className="w-3 h-3 text-emerald-300/70 mx-1.5 hidden sm:block" />
              {locales.map((loc) => {
                const active = loc === lang;
                return (
                  <Link
                    key={loc}
                    href={getLocaleHref(loc)}
                    className={`px-2 py-0.5 text-[11px] font-semibold rounded transition-colors ${
                      active
                        ? "bg-[#059669] text-white"
                        : "text-emerald-100/80 hover:text-white hover:bg-white/10"
                    }`}
                    hrefLang={loc}
                  >
                    {loc === "ar" ? "عربي" : localeLabels[loc].short}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="h-[72px] flex items-center justify-between gap-4">
          <Link
            href={`/${lang}`}
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] rounded-lg"
          >
            <BefaplastLogo variant="dark" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main">
            {navLinks.map((item) => {
              const active = isActive(item.href, item.exact);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3.5 py-2 text-sm font-medium rounded-lg transition-colors ${
                    active
                      ? "text-[#047857] bg-emerald-50 font-semibold"
                      : "text-slate-700 hover:text-[#062019] hover:bg-emerald-50/60"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              href={`/${lang}/contact`}
              className="inline-flex items-center gap-2 rounded-lg bg-[#059669] hover:bg-[#047857] text-white px-4 py-2.5 text-sm font-semibold shadow-sm shadow-emerald-900/15 hover:shadow-md transition-all duration-200"
            >
              <span>{dict.nav.cta}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center p-2 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors"
            aria-label={mobileOpen ? dict.nav.closeMenu : dict.nav.openMenu}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white shadow-lg">
          <div className="px-4 py-4 space-y-1">
            {navLinks.map((item) => {
              const active = isActive(item.href, item.exact);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`block px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    active
                      ? "bg-emerald-50 text-[#047857] font-semibold"
                      : "text-slate-700 hover:bg-emerald-50/50"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            <div className="pt-3 mt-3 border-t border-slate-200 flex flex-col gap-3">
              <div className="flex items-center gap-2 px-1">
                {locales.map((loc) => (
                  <Link
                    key={loc}
                    href={getLocaleHref(loc)}
                    onClick={() => setMobileOpen(false)}
                    className={`flex-1 text-center py-2 text-xs font-semibold rounded-lg border transition-colors ${
                      loc === lang
                        ? "bg-[#062019] text-white border-[#062019]"
                        : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-emerald-50"
                    }`}
                  >
                    {localeLabels[loc].native}
                  </Link>
                ))}
              </div>
              <Link
                href={`/${lang}/contact`}
                onClick={() => setMobileOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#059669] hover:bg-[#047857] text-white px-4 py-3 text-sm font-semibold transition-colors"
              >
                <span>{dict.nav.cta}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
