"use client";

import React from "react";
import Link from "next/link";
import { Mail, ArrowUp, MessageSquare } from "lucide-react";
import type { Locale } from "@/i18n/config";

interface FloatingQuickActionsProps {
  lang: Locale;
}

export function FloatingQuickActions({ lang }: FloatingQuickActionsProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="fixed end-4 bottom-6 z-40 flex flex-col gap-2.5">
      <a
        href="https://wa.me/212661489230"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp BEFAPLAST"
        className="w-11 h-11 rounded-full bg-[#10B981] hover:bg-[#059669] text-white shadow-lg shadow-emerald-900/25 flex items-center justify-center transition-transform hover:scale-105"
      >
        <MessageSquare className="w-5 h-5" />
      </a>
      <Link
        href={`/${lang}/contact`}
        aria-label="Contact"
        className="w-11 h-11 rounded-full bg-[#059669] hover:bg-[#047857] text-white shadow-lg shadow-emerald-900/25 flex items-center justify-center transition-transform hover:scale-105"
      >
        <Mail className="w-5 h-5" />
      </Link>
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Top"
        className="w-11 h-11 rounded-full bg-slate-700/90 hover:bg-[#062019] text-white shadow-lg flex items-center justify-center transition-transform hover:scale-105 cursor-pointer"
      >
        <ArrowUp className="w-5 h-5" />
      </button>
    </div>
  );
}
