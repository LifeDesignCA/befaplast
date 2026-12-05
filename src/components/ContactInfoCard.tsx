import React from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageSquare,
  Navigation,
  ExternalLink,
} from "lucide-react";
import type { Dictionary } from "@/i18n/types";

interface ContactInfoCardProps {
  dict: Dictionary;
}

export function ContactInfoCard({ dict }: ContactInfoCardProps) {
  const info = dict.contactInfo;

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-[#0A1628] text-white p-6 sm:p-8 border border-white/10 shadow-lg bg-blueprint-dark">
        <h3 className="text-xl font-bold">{info.title}</h3>
        <p className="mt-2 text-sm text-slate-300 leading-relaxed">
          {info.subtitle}
        </p>

        <div className="mt-6 space-y-4">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-lg bg-white/10 border border-white/10 flex items-center justify-center shrink-0">
              <MapPin className="w-5 h-5 text-[#3B82F6]" />
            </div>
            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-slate-400">
                {info.addressLabel}
              </p>
              <p className="mt-0.5 text-sm font-medium text-white">
                {info.addressValue}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-lg bg-white/10 border border-white/10 flex items-center justify-center shrink-0">
              <Phone className="w-5 h-5 text-[#EA580C]" />
            </div>
            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-slate-400">
                {info.phoneLabel}
              </p>
              <a
                href="tel:+212523324890"
                dir="ltr"
                className="mt-0.5 inline-block text-sm font-mono font-semibold text-white hover:text-[#60A5FA] transition-colors"
              >
                {info.phoneValue}
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-lg bg-white/10 border border-white/10 flex items-center justify-center shrink-0">
              <Mail className="w-5 h-5 text-[#3B82F6]" />
            </div>
            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-slate-400">
                {info.emailLabel}
              </p>
              <a
                href="mailto:contact@befaplast.ma"
                dir="ltr"
                className="mt-0.5 inline-block text-sm font-medium text-white hover:text-[#60A5FA] transition-colors"
              >
                {info.emailValue}
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-lg bg-white/10 border border-white/10 flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5 text-slate-300" />
            </div>
            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-slate-400">
                {info.hoursLabel}
              </p>
              <p className="mt-0.5 text-sm text-slate-200">{info.hoursValue}</p>
            </div>
          </div>
        </div>

        <div className="mt-7 pt-6 border-t border-white/10">
          <a
            href="https://wa.me/212661489230"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-3 text-sm font-semibold transition-colors"
          >
            <MessageSquare className="w-4 h-4 shrink-0" />
            <span>{info.whatsappCta}</span>
          </a>
        </div>
      </div>

      {/* Industrial Corridor Architectural Locator Map */}
      <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xs">
        <div className="p-5 flex items-start justify-between gap-3 border-b border-slate-100">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-lg bg-[#0A1628] text-white flex items-center justify-center shrink-0">
              <Navigation className="w-5 h-5 text-[#3B82F6]" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-[#0A1628]">{info.mapTitle}</h4>
              <p className="mt-0.5 text-xs text-slate-600 leading-relaxed">
                {info.mapSubtitle}
              </p>
            </div>
          </div>
          <a
            href="https://www.google.com/maps/search/?api=1&query=33.6866,-7.3829"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Google Maps"
            className="inline-flex items-center gap-1 rounded-md border border-slate-200 hover:border-[#2563EB] px-2.5 py-1.5 text-[11px] font-mono font-semibold text-[#0A1628] hover:text-[#1D4ED8] transition-colors shrink-0"
          >
            <span>Maps</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>

        <a
          href="https://www.google.com/maps/search/?api=1&query=33.6866,-7.3829"
          target="_blank"
          rel="noopener noreferrer"
          className="block relative h-52 w-full bg-[#0F1E36] overflow-hidden group"
          dir="ltr"
        >
          <svg
            viewBox="0 0 520 220"
            className="w-full h-full object-cover"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            {/* Grid */}
            <defs>
              <pattern id="mapGrid" width="26" height="26" patternUnits="userSpaceOnUse">
                <path
                  d="M 26 0 L 0 0 0 26"
                  fill="none"
                  stroke="rgba(148,163,184,0.12)"
                  strokeWidth="1"
                />
              </pattern>
            </defs>
            <rect width="520" height="220" fill="#0B192E" />
            <rect width="520" height="220" fill="url(#mapGrid)" />

            {/* Atlantic Ocean subtle coastline */}
            <path
              d="M 0 0 L 520 0 L 520 56 C 430 62, 340 72, 240 82 C 150 92, 80 105, 0 116 Z"
              fill="#11284A"
            />
            <path
              d="M 0 116 C 80 105, 150 92, 240 82 C 340 72, 430 62, 520 56"
              fill="none"
              stroke="#3B82F6"
              strokeOpacity="0.45"
              strokeWidth="1.5"
            />

            {/* Highway A1 Casablanca -> Mohammedia -> Rabat */}
            <path
              d="M 20 185 C 125 162, 210 144, 285 128 C 365 112, 440 96, 510 82"
              fill="none"
              stroke="#EA580C"
              strokeWidth="3"
              strokeDasharray="6 4"
            />

            {/* Secondary industrial road */}
            <path
              d="M 245 137 L 265 102 L 325 94"
              fill="none"
              stroke="rgba(255,255,255,0.28)"
              strokeWidth="1.5"
            />

            {/* Industrial Zone Polygon */}
            <rect
              x="230"
              y="104"
              width="76"
              height="42"
              rx="6"
              fill="rgba(37,99,235,0.2)"
              stroke="#3B82F6"
              strokeWidth="1.2"
            />

            {/* Ocean label */}
            <text
              x="36"
              y="34"
              fill="rgba(147,197,253,0.45)"
              fontSize="10"
              fontFamily="monospace"
              letterSpacing="3"
            >
              OCEAN ATLANTIQUE
            </text>

            {/* City markers */}
            <circle cx="86" cy="170" r="4" fill="#94A3B8" />
            <text
              x="66"
              y="194"
              fill="#CBD5E1"
              fontSize="10.5"
              fontFamily="sans-serif"
              fontWeight="600"
            >
              Casablanca
            </text>

            <circle cx="445" cy="95" r="4" fill="#94A3B8" />
            <text
              x="432"
              y="116"
              fill="#CBD5E1"
              fontSize="10.5"
              fontFamily="sans-serif"
              fontWeight="600"
            >
              Rabat
            </text>

            {/* Highway A1 Badge */}
            <rect x="148" y="148" width="32" height="16" rx="4" fill="#EA580C" />
            <text
              x="164"
              y="159.5"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="9.5"
              fontFamily="monospace"
              fontWeight="700"
            >
              A1
            </text>

            {/* BEFAPLAST Mohammedia Beacon */}
            <circle cx="268" cy="124" r="18" fill="#2563EB" fillOpacity="0.24" />
            <circle cx="268" cy="124" r="10" fill="#2563EB" fillOpacity="0.45" />
            <circle
              cx="268"
              cy="124"
              r="5.5"
              fill="#FFFFFF"
              stroke="#2563EB"
              strokeWidth="2.5"
            />

            {/* BEFAPLAST Pin Label */}
            <rect
              x="284"
              y="108"
              width="126"
              height="32"
              rx="6"
              fill="#0A1628"
              stroke="rgba(96,165,250,0.6)"
              strokeWidth="1"
            />
            <text
              x="294"
              y="122"
              fill="#FFFFFF"
              fontSize="10.5"
              fontFamily="sans-serif"
              fontWeight="700"
            >
              BEFAPLAST · ZI Lot 48
            </text>
            <text
              x="294"
              y="134"
              fill="#60A5FA"
              fontSize="9"
              fontFamily="monospace"
            >
              33.6866° N, 7.3829° W
            </text>
          </svg>
        </a>
      </div>
    </div>
  );
}
