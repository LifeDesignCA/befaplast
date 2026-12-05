import React from "react";
import { assetUrl } from "@/lib/assets";

interface BefaplastLogoProps {
  variant?: "dark" | "light";
  className?: string;
}

export function BefaplastLogo({
  variant = "dark",
  className = "",
}: BefaplastLogoProps) {
  const isLightText = variant === "light";

  return (
    <div
      dir="ltr"
      className={`inline-flex items-center gap-3 select-none ${className}`}
    >
      <div
        className={`flex items-center justify-center shrink-0 ${
          isLightText
            ? "bg-white/95 rounded-xl p-1.5 shadow-sm ring-1 ring-emerald-300/30"
            : ""
        }`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={assetUrl("/images/befaplast-mark.png")}
          alt="BEFAPLAST Logo"
          width={36}
          height={46}
          className={isLightText ? "h-9 w-auto object-contain" : "h-11 w-auto object-contain"}
        />
      </div>

      <div className="flex flex-col leading-none">
        <span
          className={`text-[1.35rem] font-extrabold tracking-[0.06em] ${
            isLightText ? "text-white" : "text-[#0F2942]"
          }`}
        >
          BEFA<span className="text-[#059669]">PLAST</span>
        </span>
        <span
          className={`mt-1 font-mono text-[9.5px] font-medium tracking-[0.18em] uppercase ${
            isLightText ? "text-emerald-200/75" : "text-slate-500"
          }`}
        >
          INJECTION · THERMOFORMING
        </span>
      </div>
    </div>
  );
}
