import type { Locale } from "@repo/design_system/i18n/locale";

export const CARD_ID = "eid-province-map";
export const TITLE = "Amostras por Província";
export const TITLE_EN = "Samples by Province";
export const ENDPOINT = "/summary/indicators_by_province/";
export const DRILL_ENDPOINT = "/facilities/key_indicators/";

/** Grey for a place without a row (the kit's "Sem dados" grey). */
export const NO_DATA_COLOR = "#C4CDD5";
/** Lowest shade, so a place at 0% positivity stays visible (the district maps' own floor). */
export const MIN_RATIO = 0.1;

export const LABELS = {
  HOME: "Moçambique",
  PROVINCE_HINT: "Clique numa província para ver os distritos",
  DISTRICT_HINT: "Clique num distrito para ver as unidades sanitárias",
  FACILITY_TABLE: "Unidades sanitárias do distrito",
  FACILITY_SEARCH: "Procurar unidade sanitária",
  FACILITY_EMPTY: "Sem dados para este distrito no período.",
  FACILITY_TOTAL: "Total do distrito",
  NO_FACILITY: "Sem unidade sanitária",
  LEGEND: "Positividade",
  NO_DATA: "Sem dados",
} as const;

export const LABELS_EN: Record<keyof typeof LABELS, string> = {
  HOME: "Mozambique",
  PROVINCE_HINT: "Click a province to see its districts",
  DISTRICT_HINT: "Click a district to see its health facilities",
  FACILITY_TABLE: "Health facilities of the district",
  FACILITY_SEARCH: "Search health facility",
  FACILITY_EMPTY: "No data for this district in the period.",
  FACILITY_TOTAL: "District total",
  NO_FACILITY: "No health facility",
  LEGEND: "Positivity",
  NO_DATA: "No data",
};

/** LABELS in `locale`. */
export const labelsFor = (locale: Locale = "pt"): Record<keyof typeof LABELS, string> => (locale === "en" ? LABELS_EN : LABELS);
