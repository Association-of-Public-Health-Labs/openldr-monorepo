/**
 * Languages of the dashboards. Portuguese is the default: every user without a stored
 * language (all users created before this feature) sees Portuguese.
 */
export type Locale = "pt" | "en";

export const LOCALES: readonly Locale[] = ["pt", "en"];

export const DEFAULT_LOCALE: Locale = "pt";

/** Names shown in the language switch, each in its own language. */
export const LOCALE_NAMES: Record<Locale, string> = { pt: "Português", en: "English" };

/** A text in both languages; use it for labels kept in constants outside React. */
export interface Localized {
  pt: string;
  en: string;
}

export type Translatable = string | Localized;

export function isLocale(value: unknown): value is Locale {
  return value === "pt" || value === "en";
}

/** Any stored value as a locale; anything unknown is Portuguese. */
export function parseLocale(value: unknown): Locale {
  return isLocale(value) ? value : DEFAULT_LOCALE;
}

/** Picks the text of a locale: `tr(locale, "Testes", "Tests")` or `tr(locale, { pt, en })`. */
export function tr(locale: Locale, text: Translatable, en?: string): string {
  if (typeof text === "string") return locale === "en" && en !== undefined ? en : text;
  return text[locale];
}

/** The BCP 47 tag for `Intl` / `toLocale*String` (the dashboards used pt-PT and pt-BR before). */
export const INTL_LOCALE: Record<Locale, string> = { pt: "pt-PT", en: "en-GB" };

/** The Clerk metadata the language lives in. */
export interface LocaleMetadataSource {
  publicMetadata?: unknown;
  unsafeMetadata?: unknown;
}

export const LANGUAGE_KEY = "language";

function read(metadata: unknown): Locale | undefined {
  if (!metadata || typeof metadata !== "object") return undefined;
  const value = (metadata as Record<string, unknown>)[LANGUAGE_KEY];
  return isLocale(value) ? value : undefined;
}

/**
 * The user's language: the user's own choice (`unsafeMetadata.language`, written from the settings
 * drawer) wins over the default an admin set (`publicMetadata.language`); with neither, Portuguese.
 */
export function userLocale(user: LocaleMetadataSource | null | undefined): Locale {
  return read(user?.unsafeMetadata) ?? read(user?.publicMetadata) ?? DEFAULT_LOCALE;
}
