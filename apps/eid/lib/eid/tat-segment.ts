import { labelIn, TAT_SEGMENTS } from "@/lib/eid/series";
import type { Locale } from "@repo/design_system/i18n/locale";
import type { Params } from "@repo/design_system/lib/report/params";

/** The segment shown on the first view; the API default, so no `category` is sent (hits the cache seed). */
export const DEFAULT_CATEGORY = 0;

/** `{}` for the default segment, `{category}` otherwise. */
export const categoryParams = (category: number): Params => (category !== DEFAULT_CATEGORY ? { category } : {});

const labelOf = (category: number, locale: Locale) => labelIn(TAT_SEGMENTS[category] ?? TAT_SEGMENTS[DEFAULT_CATEGORY], locale);

/** "<card title> - <segment label>"; an unknown segment falls back to segment 0. */
export const segmentTitle = (title: string, category: number, locale: Locale = "pt") => `${title} - ${labelOf(category, locale)}`;

/** "TRL - <segment label>", shared by the Sumário and Laboratório TRL cards ("TAT - …" in English). */
export const titleFor = (category: number, locale: Locale = "pt") => segmentTitle(locale === "en" ? "TAT" : "TRL", category, locale);
