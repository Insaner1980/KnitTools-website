import { SITE_URL } from "../i18n/config";

export { SITE_URL };
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const SOFTWARE_APPLICATION_ID = `${SITE_URL}/#softwareapplication`;
export const APP_LANGUAGES = [
  ["en", "English"],
  ["fi", "Suomi"],
  ["sv", "Svenska"],
  ["da", "Dansk"],
  ["nb", "Norsk"],
  ["nl", "Nederlands"],
  ["de", "Deutsch"],
  ["fr", "Français"],
  ["it", "Italiano"],
  ["pt", "Português"],
  ["pt-BR", "Português (Brasil)"],
  ["es", "Español"],
  ["ja", "日本語"],
  ["ko", "한국어"],
] as const;
export const FINNVEK_URL = "https://finnvek.com";
export const CONTACT_EMAIL = "contact@finnvek.com";
export const CONTACT_MAILTO = `mailto:${CONTACT_EMAIL}`;

export const SOCIAL_PROFILE_URLS = [
  "https://www.instagram.com/finnvekapps/",
  "https://www.tiktok.com/@finnvekapps",
  "https://www.youtube.com/@Finnvekapps",
  "https://x.com/finnvek",
] as const;

// Sovelluksen Play-kauppasivu (applicationId KnitTools-projektin app/build.gradle.kts:stä)
export const GOOGLE_PLAY_URL =
  "https://play.google.com/store/apps/details?id=com.finnvek.knittools";
