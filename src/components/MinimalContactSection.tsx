"use client";

import React, { useState } from "react";
import { CheckCircle2, MessageSquare, Send, RefreshCw, Briefcase } from "lucide-react";
import type { Dictionary } from "@/i18n/types";
import type { Locale } from "@/i18n/config";

interface MinimalContactSectionProps {
  lang: Locale;
  dict: Dictionary;
}

const careersCopy: Record<
  Locale,
  { heading: string; cta: string; subject: string; formSubtitle: string; objectLabel: string; objectPlaceholder: string }
> = {
  fr: {
    heading: "CANDIDATURES SPONTANÉES",
    cta: "Déposer un dossier",
    subject: "Candidature spontanée — BEFAPLAST Mohammedia",
    formSubtitle: "Complétez le formulaire de contact ci-dessous.",
    objectLabel: "Objet / Procédé *",
    objectPlaceholder: "Ex. Demande de devis injection plastique ou thermoformage",
  },
  en: {
    heading: "SPONTANEOUS APPLICATIONS",
    cta: "Submit your resume",
    subject: "Job Application — BEFAPLAST Mohammedia",
    formSubtitle: "Fill out the contact form below and our team will respond promptly.",
    objectLabel: "Subject / Process *",
    objectPlaceholder: "e.g. Plastic injection or thermoforming RFQ",
  },
  ar: {
    heading: "الترشيحات التلقائية والتوظيف",
    cta: "إرسال السيرة الذاتية",
    subject: "طلب توظيف — BEFAPLAST المحمدية",
    formSubtitle: "املأ استمارة التواصل أدناه وسيتواصل معك فريقنا في أقرب وقت.",
    objectLabel: "الموضوع / التقنية *",
    objectPlaceholder: "مثال: طلب عرض سعر للحقن البلاستيكي أو التشكيل الحراري",
  },
};

export function MinimalContactSection({ lang, dict }: MinimalContactSectionProps) {
  const [form, setForm] = useState({
    fullName: "",
    company: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const copy = careersCopy[lang];
  const f = dict.quoteForm.fields;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ref = `BFP-${Date.now().toString(36).toUpperCase().slice(-6)}`;
    setSubmittedRef(ref);
  };

  const whatsappUrl = `https://wa.me/212661518727?text=${encodeURIComponent(
    `Bonjour BEFAPLAST (${submittedRef ?? "Contact"})\nNom: ${form.fullName}\nSociété: ${form.company}\nEmail: ${form.email}\nTél: ${form.phone}\nObjet: ${form.subject}\nMessage: ${form.message}`
  )}`;

  return (
    <section id="contactez-nous" className="py-16 lg:py-24 bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Clayens-style soft off-white card with left factory details + right underline form */}
        <div className="rounded-xl bg-[#F6FAF8] border border-emerald-900/10 p-8 sm:p-12 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Address & Plant Info Column */}
            <div className="lg:col-span-4 space-y-5 text-sm text-slate-600 lg:pt-12">
              <div className="space-y-1.5">
                <p className="font-bold text-[#0F2942] uppercase tracking-wider text-xs">
                  {dict.contactInfo.addressLabel}
                </p>
                <p className="leading-relaxed">{dict.contactInfo.addressValue}</p>
              </div>

              <div className="space-y-1.5">
                <p className="font-bold text-[#0F2942] uppercase tracking-wider text-xs">
                  {dict.contactInfo.factoryLabel}
                </p>
                <p className="leading-relaxed">{dict.contactInfo.factoryValue}</p>
              </div>

              <div className="space-y-1">
                <p className="font-bold text-[#0F2942] uppercase tracking-wider text-xs">
                  LEGAL ENTITY
                </p>
                <p className="font-semibold text-slate-700">BEFAPLAST SARL</p>
              </div>

              <div className="space-y-1">
                <p className="font-bold text-[#0F2942] uppercase tracking-wider text-xs">
                  {dict.contactInfo.iceLabel}
                </p>
                <p dir="ltr" className="font-mono font-bold text-[#0F2942]">
                  {dict.contactInfo.iceValue}
                </p>
              </div>

              <div className="space-y-1">
                <p className="font-bold text-[#0F2942] uppercase tracking-wider text-xs">
                  {dict.contactInfo.phoneLabel}
                </p>
                <a
                  href="tel:+212661518727"
                  dir="ltr"
                  className="inline-block font-mono font-semibold text-[#059669] hover:underline"
                >
                  {dict.contactInfo.phoneValue}
                </a>
              </div>

              <div className="space-y-1">
                <p className="font-bold text-[#0F2942] uppercase tracking-wider text-xs">
                  {dict.contactInfo.emailLabel}
                </p>
                <a
                  href="mailto:befaplast@gmail.com"
                  dir="ltr"
                  className="inline-block font-medium text-[#059669] hover:underline"
                >
                  {dict.contactInfo.emailValue}
                </a>
              </div>

              <div className="pt-2">
                <a
                  href="https://wa.me/212661518727"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-[#10B981] hover:bg-[#059669] text-white px-4 py-2.5 text-xs font-bold transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>WhatsApp B2B</span>
                </a>
              </div>
            </div>

            {/* Right Minimalist Underline Contact Form */}
            <div className="lg:col-span-8">
              <h2 className="text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-[#0F2942]">
                {dict.nav.contact}
              </h2>
              <p className="mt-1.5 text-sm font-medium text-[#059669]">
                {copy.formSubtitle}
              </p>

              {submittedRef ? (
                <div className="mt-8 rounded-xl bg-white border border-emerald-200 p-8 text-center space-y-4">
                  <div className="mx-auto w-12 h-12 rounded-full bg-emerald-50 flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6 text-[#059669]" />
                  </div>
                  <h3 className="text-xl font-bold text-[#0F2942]">
                    {dict.quoteForm.successTitle}
                  </h3>
                  <p className="inline-block rounded bg-emerald-50 px-3 py-1 font-mono text-xs font-semibold text-[#047857]">
                    REF · {submittedRef}
                  </p>
                  <p className="text-sm text-slate-600 max-w-md mx-auto">
                    {dict.quoteForm.successBody}
                  </p>
                  <div className="flex flex-wrap justify-center gap-3 pt-2">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-md bg-[#10B981] hover:bg-[#059669] text-white px-4 py-2.5 text-xs font-bold"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>WhatsApp B2B</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedRef(null);
                        setForm({
                          fullName: "",
                          company: "",
                          email: "",
                          phone: "",
                          subject: "",
                          message: "",
                        });
                      }}
                      className="inline-flex items-center gap-2 rounded-md bg-[#0F2942] text-white px-4 py-2.5 text-xs font-bold cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>{dict.quoteForm.resetButton}</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold text-[#0F2942] mb-1">
                        {f.fullName}
                      </label>
                      <input
                        type="text"
                        required
                        value={form.fullName}
                        onChange={(e) =>
                          setForm((s) => ({ ...s, fullName: e.target.value }))
                        }
                        placeholder={f.fullNamePlaceholder}
                        className="w-full bg-transparent border-0 border-b border-slate-300 focus:border-[#059669] py-2 text-sm text-[#0F2942] placeholder:text-slate-400 focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#0F2942] mb-1">
                        {f.company}
                      </label>
                      <input
                        type="text"
                        required
                        value={form.company}
                        onChange={(e) =>
                          setForm((s) => ({ ...s, company: e.target.value }))
                        }
                        placeholder={f.companyPlaceholder}
                        className="w-full bg-transparent border-0 border-b border-slate-300 focus:border-[#059669] py-2 text-sm text-[#0F2942] placeholder:text-slate-400 focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold text-[#0F2942] mb-1">
                        {f.email}
                      </label>
                      <input
                        type="email"
                        required
                        dir="ltr"
                        value={form.email}
                        onChange={(e) =>
                          setForm((s) => ({ ...s, email: e.target.value }))
                        }
                        placeholder={f.emailPlaceholder}
                        className="w-full bg-transparent border-0 border-b border-slate-300 focus:border-[#059669] py-2 text-sm text-[#0F2942] placeholder:text-slate-400 focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#0F2942] mb-1">
                        {f.phone}
                      </label>
                      <input
                        type="tel"
                        required
                        dir="ltr"
                        value={form.phone}
                        onChange={(e) =>
                          setForm((s) => ({ ...s, phone: e.target.value }))
                        }
                        placeholder={f.phonePlaceholder}
                        className="w-full bg-transparent border-0 border-b border-slate-300 focus:border-[#059669] py-2 text-sm text-[#0F2942] placeholder:text-slate-400 focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#0F2942] mb-1">
                      {copy.objectLabel}
                    </label>
                    <input
                      type="text"
                      required
                      value={form.subject}
                      onChange={(e) =>
                        setForm((s) => ({ ...s, subject: e.target.value }))
                      }
                      placeholder={copy.objectPlaceholder}
                      className="w-full bg-transparent border-0 border-b border-slate-300 focus:border-[#059669] py-2 text-sm text-[#0F2942] placeholder:text-slate-400 focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#0F2942] mb-1">
                      {f.message}
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={form.message}
                      onChange={(e) =>
                        setForm((s) => ({ ...s, message: e.target.value }))
                      }
                      placeholder={f.messagePlaceholder}
                      className="w-full bg-transparent border-0 border-b border-slate-300 focus:border-[#059669] py-2 text-sm text-[#0F2942] placeholder:text-slate-400 focus:outline-none transition-colors resize-y"
                    />
                  </div>

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                    <p className="text-xs text-slate-500">
                      {dict.quoteForm.responseGuarantee}
                    </p>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-md bg-[#059669] hover:bg-[#047857] text-white px-6 py-3 text-xs font-bold uppercase tracking-wider shadow-sm transition-colors cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5 rtl:-scale-x-100" />
                      <span>{dict.quoteForm.submit}</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Clayens-style Spontaneous Applications strip */}
        <div className="mt-12 text-center space-y-2.5">
          <h3 className="text-sm font-extrabold uppercase tracking-[0.15em] text-[#059669]">
            {copy.heading}
          </h3>
          <a
            href={`mailto:befaplast@gmail.com?subject=${encodeURIComponent(copy.subject)}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F2942] hover:text-[#059669] transition-colors"
          >
            <Briefcase className="w-4 h-4 text-[#059669]" />
            <span>{copy.cta}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
