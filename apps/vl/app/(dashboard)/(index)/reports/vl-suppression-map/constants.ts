export const CARD_ID = "vl-suppression-map";
import type { Localized } from "@repo/design_system/i18n/locale";

export const TITLE: Localized = { pt: "Média da Supressão Viral", en: "Average Viral Suppression" };
export const ENDPOINT = "/summary/suppression_by_province_by_month/";
export const FACILITY_ENDPOINT = "/facilities/tested_samples_by_facility/";

export const LABELS = {
  HOME: { pt: "Moçambique", en: "Mozambique" },
  PROVINCE_HINT: { pt: "Clique numa província para ver os distritos", en: "Click a province to see its districts" },
  DISTRICT_HINT: { pt: "Clique num distrito para ver as unidades sanitárias", en: "Click a district to see its health facilities" },
  FACILITY_TABLE: { pt: "Unidades sanitárias do distrito", en: "Health facilities of the district" },
  FACILITY_SEARCH: { pt: "Procurar unidade sanitária", en: "Search health facility" },
  FACILITY_EMPTY: { pt: "Sem dados para este distrito no período.", en: "No data for this district in the period." },
  FACILITY_TOTAL: { pt: "Total do distrito", en: "District total" },
} as const satisfies Record<string, Localized>;
export const MAP_COLOR = "#00b000";
