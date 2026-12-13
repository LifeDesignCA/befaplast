import React from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageSquare,
  Navigation,
  ExternalLink,
  FileBadge2,
} from "lucide-react";
import type { Dictionary } from "@/i18n/types";

interface ContactInfoCardProps {
  dict: Dictionary;
}

export function ContactInfoCard({ dict }: ContactInfoCardProps) {
  const info = dict.contactInfo;

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-[#062019] text-white p-6 sm:p-8 border border-emerald-400/20 shadow-lg bg-blueprint-dark">
        <h3 className="text-xl font-bold">{info.title}</h3>
        <p className="mt-2 text-sm text-emerald-100/80 leading-relaxed">
          {info.subtitle}
        </p>

        <div className="mt-6 space-y-4">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-lg bg-emerald-400/10 border border-emerald-400/20 flex items-center justify-center shrink-0">
              <MapPin className="w-5 h-5 text-[#34D399]" />
            </div>
            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-emerald-200/65">
                {info.addressLabel}
              </p>
              <p className="mt-0.5 text-sm font-medium text-white">
                {info.addressValue}
              </p>
              <p className="mt-2.5 text-xs font-mono uppercase tracking-wider text-emerald-200/65">
                {info.factoryLabel}
              </p>
              <p className="mt-0.5 text-sm font-medium text-white">
                {info.factoryValue}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-lg bg-emerald-400/10 border border-emerald-400/20 flex items-center justify-center shrink-0">
              <FileBadge2 className="w-5 h-5 text-[#6EE7B7]" />
            </div>
            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-emerald-200/65">
                {info.iceLabel}
              </p>
              <p dir="ltr" className="mt-0.5 text-sm font-mono font-semibold text-white">
                {info.iceValue}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-lg bg-lime-400/10 border border-lime-400/20 flex items-center justify-center shrink-0">
              <Phone className="w-5 h-5 text-[#A3E635]" />
            </div>
            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-emerald-200/65">
                {info.phoneLabel}
              </p>
              <a
                href="tel:+212661518727"
                dir="ltr"
                className="mt-0.5 inline-block text-sm font-mono font-semibold text-white hover:text-[#6EE7B7] transition-colors"
              >
                {info.phoneValue}
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-lg bg-emerald-400/10 border border-emerald-400/20 flex items-center justify-center shrink-0">
              <Mail className="w-5 h-5 text-[#34D399]" />
            </div>
            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-emerald-200/65">
                {info.emailLabel}
              </p>
              <a
                href="mailto:befaplast@gmail.com"
                dir="ltr"
                className="mt-0.5 inline-block text-sm font-medium text-white hover:text-[#6EE7B7] transition-colors"
              >
                {info.emailValue}
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-lg bg-white/10 border border-white/10 flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5 text-emerald-200" />
            </div>
            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-emerald-200/65">
                {info.hoursLabel}
              </p>
              <p className="mt-0.5 text-sm text-emerald-50">{info.hoursValue}</p>
            </div>
          </div>
        </div>

        <div className="mt-7 pt-6 border-t border-emerald-400/15">
          <a
            href="https://wa.me/212661518727"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#10B981] hover:bg-[#059669] text-white px-4 py-3 text-sm font-semibold shadow-sm transition-colors"
          >
            <MessageSquare className="w-4 h-4 shrink-0" />
            <span>{info.whatsappCta}</span>
          </a>
        </div>
      </div>

      {/* Industrial Corridor Architectural Locator Map (Vibrant Forest & Emerald) */}
      <div className="rounded-2xl bg-white border border-emerald-900/10 overflow-hidden shadow-xs">
        <div className="p-5 flex items-start justify-between gap-3 border-b border-slate-100">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-lg bg-[#062019] text-white flex items-center justify-center shrink-0">
              <Navigation className="w-5 h-5 text-[#34D399]" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-[#062019]">{info.mapTitle}</h4>
              <p className="mt-0.5 text-xs text-slate-600 leading-relaxed">
                {info.mapSubtitle}
              </p>
            </div>
          </div>
          <a
            href="https://www.google.com/maps/search/?api=1&query=Sidi+Hajjaj+Oued+Hassar+Tit+Mellil+Casablanca"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Google Maps"
            className="inline-flex items-center gap-1 rounded-md border border-emerald-200 hover:border-[#059669] bg-emerald-50/60 px-2.5 py-1.5 text-[11px] font-mono font-semibold text-[#065F46] hover:text-[#047857] transition-colors shrink-0"
          >
            <span>Maps</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>

        <a
          href="https://www.google.com/maps/search/?api=1&query=Sidi+Hajjaj+Oued+Hassar+Tit+Mellil+Casablanca"
          target="_blank"
          rel="noopener noreferrer"
          className="block relative h-52 w-full bg-[#062019] overflow-hidden group"
          dir="ltr"
        >
          <svg
            viewBox="0 0 520 220"
            className="w-full h-full object-cover"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <defs>
              <pattern id="mapGridGreen" width="26" height="26" patternUnits="userSpaceOnUse">
                <path
                  d="M 26 0 L 0 0 0 26"
                  fill="none"
                  stroke="rgba(110,231,183,0.1)"
                  strokeWidth="1"
                />
              </pattern>
            </defs>
            <rect width="520" height="220" fill="#062019" />
            <rect width="520" height="220" fill="url(#mapGridGreen)" />

            {/* Atlantic Coastline in deep teal-emerald */}
            <path
              d="M 0 0 L 520 0 L 520 56 C 430 62, 340 72, 240 82 C 150 92, 80 105, 0 116 Z"
              fill="#0B3B2E"
            />
            <path
              d="M 0 116 C 80 105, 150 92, 240 82 C 340 72, 430 62, 520 56"
              fill="none"
              stroke="#34D399"
              strokeOpacity="0.55"
              strokeWidth="1.5"
            />

            {/* Highway A1 Casablanca -> Mohammedia -> Rabat */}
            <path
              d="M 20 185 C 125 162, 210 144, 285 128 C 365 112, 440 96, 510 82"
              fill="none"
              stroke="#F59E0B"
              strokeWidth="3"
              strokeDasharray="6 4"
            />

            {/* Industrial zone connector */}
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
              fill="rgba(16,185,129,0.24)"
              stroke="#34D399"
              strokeWidth="1.3"
            />

            <text
              x="36"
              y="34"
              fill="rgba(167,243,208,0.5)"
              fontSize="10"
              fontFamily="monospace"
              letterSpacing="3"
            >
              OCEAN ATLANTIQUE
            </text>

            {/* City markers */}
            <circle cx="86" cy="170" r="4" fill="#A7F3D0" />
            <text
              x="66"
              y="194"
              fill="#D1FAE5"
              fontSize="10.5"
              fontFamily="sans-serif"
              fontWeight="600"
            >
              Casablanca
            </text>

            <circle cx="445" cy="95" r="4" fill="#A7F3D0" />
            <text
              x="432"
              y="116"
              fill="#D1FAE5"
              fontSize="10.5"
              fontFamily="sans-serif"
              fontWeight="600"
            >
              Rabat
            </text>

            {/* Highway A1 Badge */}
            <rect x="148" y="148" width="32" height="16" rx="4" fill="#F59E0B" />
            <text
              x="164"
              y="159.5"
              textAnchor="middle"
              fill="#062019"
              fontSize="9.5"
              fontFamily="monospace"
              fontWeight="800"
            >
              A1
            </text>

            {/* BEFAPLAST Mohammedia Beacon */}
            <circle cx="268" cy="124" r="19" fill="#10B981" fillOpacity="0.26" />
            <circle cx="268" cy="124" r="10.5" fill="#10B981" fillOpacity="0.52" />
            <circle
              cx="268"
              cy="124"
              r="5.5"
              fill="#FFFFFF"
              stroke="#10B981"
              strokeWidth="2.5"
            />

            {/* BEFAPLAST Casablanca Pin Label */}
            <rect
              x="284"
              y="108"
              width="148"
              height="32"
              rx="6"
              fill="#062019"
              stroke="rgba(52,211,153,0.7)"
              strokeWidth="1"
            />
            <text
              x="294"
              y="122"
              fill="#FFFFFF"
              fontSize="10"
              fontFamily="sans-serif"
              fontWeight="700"
            >
              BEFAPLAST · Tit Mellil
            </text>
            <text
              x="294"
              y="134"
              fill="#6EE7B7"
              fontSize="9"
              fontFamily="monospace"
            >
              Sidi Hajjaj · Oued Hassar
            </text>
          </svg>
        </a>
      </div>
    </div>
  );
}
