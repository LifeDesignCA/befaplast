"use client";

import React, { useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  Send,
  ShieldCheck,
  RefreshCw,
  MessageSquare,
} from "lucide-react";
import type { Dictionary } from "@/i18n/types";

interface QuoteFormProps {
  dict: Dictionary;
}

export function QuoteForm({ dict }: QuoteFormProps) {
  const searchParams = useSearchParams();
  const initialProduct = searchParams.get("produit") ?? "";

  const [formState, setFormState] = useState({
    fullName: "",
    company: "",
    email: "",
    phone: "",
    process: "both",
    sector: "industry",
    volume: "medium",
    message: initialProduct ? `${initialProduct} — ` : "",
  });

  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");
  const [referenceId, setReferenceId] = useState<string>("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");

    const ref = `BFP-${Date.now().toString(36).toUpperCase().slice(-6)}`;
    setTimeout(() => {
      setReferenceId(ref);
      setStatus("success");
    }, 300);
  };

  const whatsappSummaryUrl = `https://wa.me/212661489230?text=${encodeURIComponent(
    `Bonjour BEFAPLAST (${referenceId})\nNom: ${formState.fullName}\nSociété: ${formState.company}\nEmail: ${formState.email}\nTéléphone: ${formState.phone}\nProcédé: ${formState.process}\nProjet: ${formState.message}`
  )}`;

  if (status === "success") {
    return (
      <div className="rounded-2xl bg-white border border-slate-200 p-8 sm:p-10 shadow-sm text-center space-y-5">
        <div className="mx-auto w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center">
          <CheckCircle2 className="w-7 h-7 text-emerald-600" />
        </div>
        <div className="space-y-2">
          <h3 className="text-2xl font-bold text-[#0A1628]">
            {dict.quoteForm.successTitle}
          </h3>
          {referenceId && (
            <p className="inline-block rounded-md bg-slate-100 px-3 py-1 font-mono text-xs font-semibold text-slate-700">
              REF · {referenceId}
            </p>
          )}
          <p className="text-slate-600 max-w-md mx-auto leading-relaxed text-sm sm:text-base">
            {dict.quoteForm.successBody}
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          <a
            href={whatsappSummaryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white px-5 py-2.5 text-sm font-semibold transition-colors"
          >
            <MessageSquare className="w-4 h-4" />
            <span>WhatsApp B2B</span>
          </a>
          <button
            type="button"
            onClick={() => {
              setStatus("idle");
              setFormState({
                fullName: "",
                company: "",
                email: "",
                phone: "",
                process: "both",
                sector: "industry",
                volume: "medium",
                message: "",
              });
            }}
            className="inline-flex items-center gap-2 rounded-lg bg-[#0A1628] hover:bg-[#1D4ED8] text-white px-5 py-2.5 text-sm font-semibold transition-colors cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
            <span>{dict.quoteForm.resetButton}</span>
          </button>
        </div>
      </div>
    );
  }

  const f = dict.quoteForm.fields;

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-sm space-y-5"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            {f.fullName}
          </label>
          <input
            type="text"
            required
            value={formState.fullName}
            onChange={(e) =>
              setFormState((s) => ({ ...s, fullName: e.target.value }))
            }
            placeholder={f.fullNamePlaceholder}
            className="w-full rounded-lg border border-slate-300 bg-slate-50/50 px-3.5 py-2.5 text-sm text-[#0A1628] placeholder:text-slate-400 focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 transition-all"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            {f.company}
          </label>
          <input
            type="text"
            required
            value={formState.company}
            onChange={(e) =>
              setFormState((s) => ({ ...s, company: e.target.value }))
            }
            placeholder={f.companyPlaceholder}
            className="w-full rounded-lg border border-slate-300 bg-slate-50/50 px-3.5 py-2.5 text-sm text-[#0A1628] placeholder:text-slate-400 focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 transition-all"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            {f.email}
          </label>
          <input
            type="email"
            required
            dir="ltr"
            value={formState.email}
            onChange={(e) =>
              setFormState((s) => ({ ...s, email: e.target.value }))
            }
            placeholder={f.emailPlaceholder}
            className="w-full rounded-lg border border-slate-300 bg-slate-50/50 px-3.5 py-2.5 text-sm text-[#0A1628] placeholder:text-slate-400 focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 transition-all"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            {f.phone}
          </label>
          <input
            type="tel"
            required
            dir="ltr"
            value={formState.phone}
            onChange={(e) =>
              setFormState((s) => ({ ...s, phone: e.target.value }))
            }
            placeholder={f.phonePlaceholder}
            className="w-full rounded-lg border border-slate-300 bg-slate-50/50 px-3.5 py-2.5 text-sm text-[#0A1628] placeholder:text-slate-400 focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 transition-all"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            {f.process}
          </label>
          <select
            value={formState.process}
            onChange={(e) =>
              setFormState((s) => ({ ...s, process: e.target.value }))
            }
            className="w-full rounded-lg border border-slate-300 bg-slate-50/50 px-3 py-2.5 text-sm text-[#0A1628] focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 transition-all"
          >
            <option value="injection">{f.processOptions.injection}</option>
            <option value="thermoforming">{f.processOptions.thermoforming}</option>
            <option value="both">{f.processOptions.both}</option>
            <option value="mold">{f.processOptions.mold}</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            {f.sector}
          </label>
          <select
            value={formState.sector}
            onChange={(e) =>
              setFormState((s) => ({ ...s, sector: e.target.value }))
            }
            className="w-full rounded-lg border border-slate-300 bg-slate-50/50 px-3 py-2.5 text-sm text-[#0A1628] focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 transition-all"
          >
            <option value="industry">{f.sectorOptions.industry}</option>
            <option value="packaging">{f.sectorOptions.packaging}</option>
            <option value="logistics">{f.sectorOptions.logistics}</option>
            <option value="agro">{f.sectorOptions.agro}</option>
            <option value="automotive">{f.sectorOptions.automotive}</option>
            <option value="other">{f.sectorOptions.other}</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            {f.volume}
          </label>
          <select
            value={formState.volume}
            onChange={(e) =>
              setFormState((s) => ({ ...s, volume: e.target.value }))
            }
            className="w-full rounded-lg border border-slate-300 bg-slate-50/50 px-3 py-2.5 text-sm text-[#0A1628] focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 transition-all"
          >
            <option value="prototype">{f.volumeOptions.prototype}</option>
            <option value="medium">{f.volumeOptions.medium}</option>
            <option value="large">{f.volumeOptions.large}</option>
            <option value="recurring">{f.volumeOptions.recurring}</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-700 mb-1.5">
          {f.message}
        </label>
        <textarea
          rows={4}
          required
          value={formState.message}
          onChange={(e) =>
            setFormState((s) => ({ ...s, message: e.target.value }))
          }
          placeholder={f.messagePlaceholder}
          className="w-full rounded-lg border border-slate-300 bg-slate-50/50 px-3.5 py-2.5 text-sm text-[#0A1628] placeholder:text-slate-400 focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 transition-all resize-y"
        />
      </div>

      <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="inline-flex items-center gap-2 text-xs text-slate-500">
          <ShieldCheck className="w-4 h-4 text-[#2563EB] shrink-0" />
          <span>{dict.quoteForm.responseGuarantee}</span>
        </p>
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] disabled:opacity-60 text-white px-6 py-3 text-sm font-semibold shadow-sm transition-all cursor-pointer shrink-0"
        >
          <Send className="w-4 h-4 rtl:-scale-x-100" />
          <span>
            {status === "submitting"
              ? dict.quoteForm.submitting
              : dict.quoteForm.submit}
          </span>
        </button>
      </div>
    </form>
  );
}
