import { INTL_LOCALE, type Locale } from "./locale";

/** Month names, for code that builds dates by hand. */
export const MONTHS: Record<Locale, readonly string[]> = {
  pt: ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"],
  en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
};

export const MONTHS_SHORT: Record<Locale, readonly string[]> = {
  pt: ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"],
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
};

/** "5 de março de 2026" / "5 March 2026". */
export function formatLongDate(date: Date, locale: Locale): string {
  const month = MONTHS[locale][date.getMonth()];
  return locale === "en"
    ? `${date.getDate()} ${month} ${date.getFullYear()}`
    : `${date.getDate()} de ${month} de ${date.getFullYear()}`;
}

/** "a" / "to" between two dates of a range. */
export function rangeSeparator(locale: Locale): string {
  return locale === "en" ? "to" : "a";
}

export function intlLocale(locale: Locale): string {
  return INTL_LOCALE[locale];
}
