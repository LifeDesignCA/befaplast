"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";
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
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
      {/* Clayens-style centered slim emerald language tab at top edge */}
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex justify-center">
          <div
            className="inline-flex items-center rounded-b-lg bg-[#059669] px-2 py-0.5 shadow-xs"
            aria-label="Language switcher"
          >
            {locales.map((loc, idx) => {
              const active = loc === lang;
              return (
                <React.Fragment key={loc}>
                  <Link
                    href={getLocaleHref(loc)}
                    hrefLang={loc}
                    className={`px-2 py-0.5 text-[11px] font-bold tracking-wide transition-colors rounded ${
                      active
                        ? "text-white underline underline-offset-2"
                        : "text-emerald-100/80 hover:text-white"
                    }`}
                  >
                    {loc === "ar" ? "عربي" : localeLabels[loc].short}
                  </Link>
                  {idx < locales.length - 1 && (
                    <span className="text-emerald-200/50 text-[10px]">|</span>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        {/* Main crisp white navigation row */}
        <div className="h-[68px] flex items-center justify-between gap-4">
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
                  className={`px-3.5 py-2 text-sm font-medium transition-colors border-b-2 ${
                    active
                      ? "text-[#047857] border-[#059669] font-semibold"
                      : "text-slate-700 border-transparent hover:text-[#059669] hover:border-emerald-200"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Right Actions */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:+212523324890"
              dir="ltr"
              className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-slate-600 hover:text-[#059669] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#059669]" />
              {dict.contactInfo.phoneValue}
            </a>
            <Link
              href={`/${lang}/contact`}
              className="inline-flex items-center justify-center rounded-md bg-[#059669] hover:bg-[#047857] text-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider shadow-xs transition-all"
            >
              {dict.nav.cta}
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center p-2 rounded-lg text-slate-700 hover:bg-emerald-50 transition-colors"
            aria-label={mobileOpen ? dict.nav.closeMenu : dict.nav.openMenu}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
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
            <div className="pt-3 mt-3 border-t border-slate-200">
              <Link
                href={`/${lang}/contact`}
                onClick={() => setMobileOpen(false)}
                className="w-full inline-flex items-center justify-center rounded-md bg-[#059669] hover:bg-[#047857] text-white px-4 py-3 text-sm font-semibold transition-colors"
              >
                {dict.nav.cta}
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
