import { tr, type Locale } from "@repo/design_system/i18n/locale";

export type AgeRange = [number, number];

export const DEFAULT_AGE_RANGE: AgeRange = [15, 49];

export function parseAgeRange(min: string, max: string, locale: Locale = "pt"): AgeRange | string {
  const a = min.trim();
  const b = max.trim();
  if (a === "" || b === "" || !Number.isInteger(Number(a)) || !Number.isInteger(Number(b))) {
    return tr(locale, "Indique idades inteiras.", "Enter whole-number ages.");
  }
  const lo = Number(a);
  const hi = Number(b);
  if (lo < 0 || hi > 120) return tr(locale, "As idades devem estar entre 0 e 120.", "Ages must be between 0 and 120.");
  if (lo > hi) return tr(locale, "A idade inicial não pode ser maior que a final.", "The start age cannot be greater than the end age.");
  return [lo, hi];
}

export const ageRangeParam = (range: AgeRange): string => `${range[0]},${range[1]}`;
