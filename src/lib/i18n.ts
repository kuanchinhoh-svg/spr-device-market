export const locales = ["en", "zh", "ms"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const localeNames: Record<Locale, string> = {
  en: "English",
  zh: "中文",
  ms: "Bahasa Melayu",
};

const dictionaries = {
  en: () => import("@/lib/dictionaries/en.json").then((m) => m.default),
  zh: () => import("@/lib/dictionaries/zh.json").then((m) => m.default),
  ms: () => import("@/lib/dictionaries/ms.json").then((m) => m.default),
};

export const getDictionary = async (locale: Locale) => {
  return dictionaries[locale]();
};
