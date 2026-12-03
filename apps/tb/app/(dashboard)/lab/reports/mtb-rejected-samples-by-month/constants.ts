// import { LabType } from "./actions";
// import { getLastTwelveMonths } from "./actions";

// export const ENDPOINT = `${process.env.NEXT_PUBLIC_OPENLDR_API}/tb/gx/laboratories/rejected_samples_by_month/`;
// export const DEFAULT_TIME_INTERVAL = getLastTwelveMonths();
// export const DEFAULT_LAB_TYPE: LabType = "Conventional";
// export const REPORT_NAME = "Relatório de Amostras Rejeitadas por mês";


import { LabType } from "./actions";
import type { Locale, Localized } from "@repo/design_system/i18n/locale";
import { formatLongDate } from "@repo/design_system/i18n/format";
import { FacilityType } from "./actions";
import { getLastTwelveMonths } from "./actions";

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

/**
 * Format date in Portuguese
 */
export const formatDateInPortuguese = (dateString: string, locale: Locale = "pt"): string => {
  return formatLongDate(new Date(dateString), locale);
};

// ============================================================================
// API CONFIGURATION
// ============================================================================

export const API_CONFIG = {
  BASE_URL: `${process.env.NEXT_PUBLIC_OPENLDR_API}/tb/gx/laboratories/rejected_samples_by_month/`,
  TIMEOUT: 60000, // Increased to 60 seconds
  RETRY_ATTEMPTS: 3,
  RETRY_DELAY: 1000, // Base delay in milliseconds
} as const;

// ============================================================================
// DEFAULT VALUES
// ============================================================================

export const DEFAULTS = {
  TIME_INTERVAL: getLastTwelveMonths(),
  FACILITY_TYPE: "province" as FacilityType,
  ACTIVE_TAB: "ultra" as const,
  DISAGGREGATION: false,
  REPORT_NAME: "Relatório de Amostras Rejeitadas por mês",
  REPORT_NAME_EN: "Rejected Samples Report by Month",
} as const;

// ============================================================================
// CHART CONFIGURATION
// ============================================================================

export const CHART_CONFIG = {
  HEIGHT: 350,
  CHART_ID: "tb-stacked-chart",
  SERIES_NAME: "Amostras Rejeitadas",
  SERIES_NAME_EN: "Rejected Samples",
  COLORS: {
    ULTRA: ["#1f77b4", "#ff7f0e", "#2ca02c", "#d62728", "#9467bd"],
    XDR: ["#8c564b", "#e377c2", "#7f7f7f", "#bcbd22", "#17becf"]
  }
} as const;

// ============================================================================
// UI CONFIGURATION
// ============================================================================

export const UI_CONFIG = {
  TAB_OPTIONS: [
    { value: "ultra", label: "Ultra" },
    { value: "xdr", label: "XDR" },
  ] as const,
  MAIN_CARD_OPTIONS: {
    HEIGHT: "auto",
    LAB_TYPE: "poc",
    REPORT_TYPE: "facility",
    SUBTITLE: { pt: "Últimos 12 meses", en: "Last 12 months" } as Localized, // Will be replaced by dynamic subtitle
  } as const,
} as const;