export const SITE_URL = "https://knittoolsapp.com";

export const languages = {
  en: "English",
  fi: "Suomi",
  de: "Deutsch",
  sv: "Svenska",
  no: "Norsk",
  fr: "Français",
  nl: "Nederlands",
  da: "Dansk",
  ja: "日本語",
  ko: "한국어",
  es: "Español",
  it: "Italiano",
  "pt-BR": "Português (Brasil)",
  pt: "Português (Portugal)",
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = "en";

export function isLang(value: string | undefined): value is Lang {
  return value !== undefined && Object.hasOwn(languages, value);
}

export function getLangFromUrl(url: URL): Lang {
  const [, firstSegment] = url.pathname.split("/");
  if (firstSegment === "pt-br") return "pt-BR";
  return isLang(firstSegment) ? firstSegment : defaultLang;
}

export function getLocale(lang: Lang): string {
  if (lang === "de") return "de_DE";
  if (lang === "sv") return "sv_SE";
  if (lang === "no") return "nb_NO";
  if (lang === "fr") return "fr_FR";
  if (lang === "nl") return "nl_NL";
  if (lang === "da") return "da_DK";
  if (lang === "ko") return "ko_KR";
  if (lang === "es") return "es_ES";
  if (lang === "it") return "it_IT";
  if (lang === "pt-BR") return "pt_BR";
  if (lang === "pt") return "pt_PT";
  if (lang === "ja") return "ja_JP";
  return lang === "fi" ? "fi_FI" : "en_US";
}

export function getHtmlLang(lang: Lang): string {
  return lang === "no" ? "nb" : lang;
}

export function absoluteUrl(path: string): string {
  return `${SITE_URL}${path}`;
}
