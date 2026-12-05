import React from "react";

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
      {/* Precision interlocking mold/polymer mark in vibrant emerald */}
      <svg
        width="38"
        height="38"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1"
          y="1"
          width="38"
          height="38"
          rx="9"
          fill={isLightText ? "#0C3529" : "#062019"}
          stroke={isLightText ? "rgba(52,211,153,0.35)" : "#114737"}
          strokeWidth="1.5"
        />
        {/* Upper mold half in vibrant emerald */}
        <path
          d="M11 10H23.5C27.09 10 29.5 12.1 29.5 15.1C29.5 17.2 28.1 18.8 26.2 19.4H11V10Z"
          fill="#10B981"
        />
        {/* Lower mold half */}
        <path
          d="M11 20.8H27.2C29.4 21.4 30.8 23.2 30.8 25.5C30.8 28.6 28.2 30.8 24.4 30.8H11V20.8Z"
          fill={isLightText ? "#FFFFFF" : "#F8FAFC"}
        />
        {/* Precision cavity accents */}
        <rect x="15.5" y="13.4" width="7.2" height="3.2" rx="1.2" fill="#062019" />
        <rect x="15.5" y="24.2" width="8.5" height="3.2" rx="1.2" fill="#84CC16" />
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className={`text-xl font-extrabold tracking-[0.06em] ${
            isLightText ? "text-white" : "text-[#062019]"
          }`}
        >
          BEFA<span className="text-[#059669]">PLAST</span>
        </span>
        <span
          className={`mt-1 font-mono text-[9.5px] font-medium tracking-[0.18em] uppercase ${
            isLightText ? "text-emerald-200/70" : "text-slate-500"
          }`}
        >
          INJECTION · THERMOFORMING
        </span>
      </div>
    </div>
  );
}
