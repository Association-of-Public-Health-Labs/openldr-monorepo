import { transportEndpoints } from "@repo/design_system/lib/report/transport/data";
import type { TransportIds, TransportLabels } from "@repo/design_system/app/organisms/report/transport/labels";
import type { ReportsLabels } from "@repo/design_system/app/organisms/report/transport/reports-drawer";
import { VL_BASE } from "@/lib/vl/api";
import type { Locale } from "@repo/design_system/i18n/locale";

export const IDS: TransportIds = {
  map: "vl-transport-map",
  /** The map alone, for the image export. */
  mapImage: "vl-transport-map-image",
  detail: "vl-transport-detail",
};

/** `/hiv/vl/transport/tat_by_location/` and `/hiv/vl/transport/tat_by_week/`. */
export const ENDPOINTS = transportEndpoints(VL_BASE);

/** The weekly trend's line: VL's primary (#00B000, `--primary` under data-dashboard="vl"), as a hex value for Apex. */
export const TREND_COLOR = "#00B000";

const LABELS_PT = {
  PAGE_TITLE: "Monitoria de Transporte de Amostras",
  LEG: "Colheita à recepção no laboratório",
  MAP_TITLE: "Tempo de transporte das amostras",
  PROVINCE_HINT: "Clique numa província para ver os distritos",
  DISTRICT_HINT: "Clique num distrito para ver as unidades sanitárias",
  OTHER_DISTRICT_HINT: "Clique noutro distrito para o ver",
  CLICK_HINT: "Clique para ver os distritos",
  SELECT_TITLE: "Seleccione uma área",
  SELECT_TEXT: "Clique numa província para ver os distritos, e num distrito para ver as unidades sanitárias.",
} as const satisfies TransportLabels;

const LABELS_EN = {
  PAGE_TITLE: "Sample Transport Monitoring",
  LEG: "Collection to reception at the laboratory",
  MAP_TITLE: "Sample transport time",
  PROVINCE_HINT: "Click a province to see its districts",
  DISTRICT_HINT: "Click a district to see its health facilities",
  OTHER_DISTRICT_HINT: "Click another district to see it",
  CLICK_HINT: "Click to see the districts",
  SELECT_TITLE: "Select an area",
  SELECT_TEXT: "Click a province to see its districts, and a district to see its health facilities.",
} as const satisfies TransportLabels;

/** The page's words in Portuguese (the default). */
export const LABELS = LABELS_PT;

export const transportLabels = (locale: Locale = "pt"): TransportLabels => (locale === "en" ? LABELS_EN : LABELS_PT);

const REPORTS_PT = {
  BUTTON_OVERLINE: "Relatórios",
  BUTTON: "Semanais (Excel)",
  TITLE: "Relatórios semanais",
  SUBTITLE: "Relatórios de Carga Viral em Excel, gerados todas as semanas.",
  SEARCH: "Pesquisar semana ou mês",
  WEEK: "Semana",
  LATEST: "Mais recente",
  UPDATED: "actualizado a",
  DOWNLOAD: "Descarregar",
  NO_LINK: "Relatório não disponível",
  EMPTY: "Ainda não há relatórios semanais.",
  NO_MATCH: "Nenhum relatório corresponde à pesquisa.",
  ERROR: "Não foi possível obter os relatórios.",
  FILE: "ficheiro disponível",
  FILES: "ficheiros disponíveis",
} as const satisfies ReportsLabels;

const REPORTS_EN = {
  BUTTON_OVERLINE: "Reports",
  BUTTON: "Weekly (Excel)",
  TITLE: "Weekly reports",
  SUBTITLE: "Viral Load reports in Excel, generated every week.",
  SEARCH: "Search week or month",
  WEEK: "Week",
  LATEST: "Latest",
  UPDATED: "updated on",
  DOWNLOAD: "Download",
  NO_LINK: "Report not available",
  EMPTY: "There are no weekly reports yet.",
  NO_MATCH: "No report matches the search.",
  ERROR: "The reports could not be retrieved.",
  FILE: "file available",
  FILES: "files available",
} as const satisfies ReportsLabels;

/** The weekly CV Excel reports drawer (files in Nextcloud), in Portuguese (the default). */
export const REPORTS = REPORTS_PT;

export const reportsLabels = (locale: Locale = "pt"): ReportsLabels => (locale === "en" ? REPORTS_EN : REPORTS_PT);
