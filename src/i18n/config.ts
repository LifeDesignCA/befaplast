export const locales = ["fr", "ar", "en"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "fr";

export function isValidLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function isRtlLocale(locale: Locale): boolean {
  return locale === "ar";
}

export const localeLabels: Record<Locale, { short: string; native: string }> = {
  fr: { short: "FR", native: "Français" },
  ar: { short: "AR", native: "العربية" },
  en: { short: "EN", native: "English" },
};
