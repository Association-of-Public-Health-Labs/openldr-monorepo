import type { Localized } from "@repo/design_system/i18n/locale";

export { NO_DATA_COLOR } from "@/lib/monitoring/colors";

export const CARD_ID = "monitoring-connectivity-map";
export const TITLE: Localized = { pt: "Conectividade por província", en: "Connectivity by province" };
/** Lowest shade, so a place at 0% stays visible (as EID's maps). */
export const MIN_RATIO = 0.1;

export const LABELS = {
  HOME: { pt: "Moçambique", en: "Mozambique" },
  PROVINCE_HINT: { pt: "Clique numa província para ver os distritos", en: "Click a province to see its districts" },
  LEGEND: { pt: "Conectividade", en: "Connectivity" },
  NO_DATA: { pt: "Sem sites", en: "No sites" },
} satisfies Record<string, Localized>;
