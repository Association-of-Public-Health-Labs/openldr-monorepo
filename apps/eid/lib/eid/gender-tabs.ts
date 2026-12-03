import { tr, type Locale, type Localized } from "@repo/design_system/i18n/locale";
import type { Params } from "./api";
import type { LabType } from "./types";

/** "all" sends no lab_type (the cached default request). */
export type GenderTab = "all" | LabType;
export const GENDER_TABS: { value: GenderTab; label: string }[] = [
  { value: "all", label: "Todos" },
  { value: "conventional", label: "Convencional" },
  { value: "poc", label: "PoC" },
];
const GENDER_TAB_LABELS: Record<GenderTab, Localized> = {
  all: { pt: "Todos", en: "All" },
  conventional: { pt: "Convencional", en: "Conventional" },
  poc: { pt: "PoC", en: "PoC" },
};
/** GENDER_TABS in `locale`. */
export const genderTabs = (locale: Locale = "pt"): { value: GenderTab; label: string }[] =>
  GENDER_TABS.map((tab) => ({ value: tab.value, label: tr(locale, GENDER_TAB_LABELS[tab.value]) }));
export const DEFAULT_GENDER_TAB: GenderTab = "all";

/** A fresh `{}` for Todos, never `{lab_type: undefined}`, so the card's request keys stay stable. */
export const genderExtraParams = (tab: GenderTab): Params => (tab === "all" ? {} : { lab_type: tab });

/** Legacy title: "<title> - <categoria>". */
export const genderTitle = (title: string, tab: GenderTab, locale: Locale = "pt") =>
  `${title} - ${GENDER_TAB_LABELS[tab] ? tr(locale, GENDER_TAB_LABELS[tab]) : ""}`;

/** Patients list of a gender card: analysis date (ruling C4) and the selected lab type, so the list matches the chart. */
export const genderPatientParams = (tab: GenderTab): Params => ({ date_basis: "analysis", ...genderExtraParams(tab) });
