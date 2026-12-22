import { InitOptions } from "i18next";

/** Language that applies when no supported language is found. */
export const fallbackLng = "en";
/** Languages that a path can start with. */
export const languages = [fallbackLng, "zh"];
/** Name of the cookie that holds the selected language. */
export const cookieName = "i18next";
/** Default i18next namespace. */
export const defaultNS = "translation";

// lng = 採用的語言, ns = 採用的 name space
/** Builds the i18next options for one language and one namespace. */
export function getOptions(lng = fallbackLng, ns = defaultNS): InitOptions {
  return {
    // debug: true,
    supportedLngs: languages,
    fallbackLng,
    lng,
    fallbackNS: defaultNS,
    defaultNS,
    ns,
  };
}

/** Default locale and list of locales. */
const i18n = {
  defaultLocale: fallbackLng,
  locales: languages,
};

export default i18n;
