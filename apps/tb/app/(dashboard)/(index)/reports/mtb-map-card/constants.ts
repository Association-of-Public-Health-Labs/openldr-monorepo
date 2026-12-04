import { tr, type Locale } from "@repo/design_system/i18n/locale";
import { MONTHS } from "@repo/design_system/i18n/format";
import { LAST_12_MONTHS, MENU_LABELS } from "../i18n";

export interface TimeInterval {
  startDate: string;
  endDate: string;
}

export type ActiveTab = "ultra" | "xdr";

export type ProvinceName = "Niassa" | "Inhambane" | "Gaza" | "Maputo Provincia" | "Maputo Cidade" | "Nampula" | "Cabo Delgado" | "Zambezia" | "Sofala" | "Manica" | "Tete";

/** Province names as people write them (the keys above are the API's, without accents). */
export const PROVINCE_LABELS: Record<ProvinceName, string> = {
  "Niassa": "Niassa",
  "Inhambane": "Inhambane",
  "Gaza": "Gaza",
  "Maputo Provincia": "Maputo Província",
  "Maputo Cidade": "Maputo Cidade",
  "Nampula": "Nampula",
  "Cabo Delgado": "Cabo Delgado",
  "Zambezia": "Zambézia",
  "Sofala": "Sofala",
  "Manica": "Manica",
  "Tete": "Tete",
};

export interface MapData {
  Facility: string;
  Tested_Samples: number;
  Detected: number;
  Not_Detected: number;
  Invalid: number;
  Errors: number;
  Start_Date: string;
  End_Date: string;
  Type_Of_Result: string;
  Disaggregation: boolean;
  Facility_Type: string;
}

export interface ReportState {
  timeInterval: TimeInterval;
  activeTab: ActiveTab;
  selectedProvince: ProvinceName | null;
  /** District opened on the province map: its health facilities are listed in a table. */
  selectedDistrict: string | null;
  loading: boolean;
  error: string | null;
  data: MapData[];
  districtData: MapData[];
}

/** The health-facility table of the selected district (its own loading and error, apart from the maps). */
export interface FacilityTableState {
  rows: MapData[];
  loading: boolean;
  error: string | null;
}

// API Configuration
export const API_CONFIG = {
  ENDPOINT: `${process.env.NEXT_PUBLIC_OPENLDR_API}/tb/gx/facilities/tested_samples/`,
  TIMEOUT: 60000,
  RETRY_ATTEMPTS: 3,
  RETRY_DELAY_BASE: 1000,
} as const;

// Default Values
export const DEFAULTS = {
  ACTIVE_TAB: "ultra" as ActiveTab,
  TIME_INTERVAL: (() => {
    const endDate = new Date();
    const startDate = new Date();
    startDate.setFullYear(endDate.getFullYear() - 1);
    
    const formatDate = (date: Date): string => {
      return date.toISOString().split('T')[0];
    };

    return {
      startDate: formatDate(startDate),
      endDate: formatDate(endDate)
    };
  })(),
  SELECTED_PROVINCE: null,
} as const;

// Chart Configuration
export const CHART_CONFIG = {
  CHART_ID: "mtb-map-chart",
  COLORS: {
    ULTRA: "#e10d09",
    XDR: "#fd9a00",
  },
  PROVINCE_CODES: {
    "Tete": "tt", 
    "Maputo Provincia": "mp", 
    "Maputo Cidade": "mc", 
    "Nampula": "np",   
    "Cabo Delgado": "cd", 
    "Zambezia": "zb", 
    "Inhambane": "ib", 
    "Gaza": "gz", 
    "Sofala": "sf", 
    "Manica": "mn",  
    "Niassa": "ns",
  },
} as const;

// UI Configuration
export const UI_CONFIG = {
  TABS: [
    { value: "ultra", label: "Ultra" },
    { value: "xdr", label: "XDR" }
  ],
  LABELS: {
    TITLE: { pt: "Relatório de Positividade a Nível Nacional", en: "National Positivity Report" },
    SUBTITLE_DEFAULT: LAST_12_MONTHS,
    BREADCRUMB_HOME: { pt: "Moçambique", en: "Mozambique" },
    CLICK_INSTRUCTION: { pt: "Clique numa província para ver os distritos", en: "Click a province to see its districts" },
    CLICK_HINT: { pt: "Clique para ver os distritos", en: "Click to see the districts" },
    DISTRICT_HINT: { pt: "Clique num distrito para ver as unidades sanitárias", en: "Click a district to see its health facilities" },
    FACILITY_TABLE: { pt: "Unidades sanitárias do distrito", en: "Health facilities of the district" },
    FACILITY_SEARCH: { pt: "Procurar unidade sanitária", en: "Search health facility" },
    FACILITY_EMPTY: { pt: "Sem dados para este distrito no período.", en: "No data for this district in the period." },
    FACILITY_TOTAL: { pt: "Total do distrito", en: "District total" },
    LEGEND: { pt: "Positividade", en: "Positivity" },
    EXPORT_EXCEL: MENU_LABELS.EXPORT_EXCEL,
    EXPORT_IMAGE: MENU_LABELS.EXPORT_IMAGE,
    RESTART_REPORT: { pt: "Reiniciar o relatório", en: "Reset report" },
  },
  ERROR_MESSAGES: {
    NETWORK_ERROR: { pt: "Erro de rede. Verifique sua conexão.", en: "Network error. Check your connection." },
    TIMEOUT: { pt: "Tempo limite excedido. Tente novamente.", en: "Request timed out. Please try again." },
    SERVER_ERROR: { pt: "Erro do servidor. Tente novamente mais tarde.", en: "Server error. Please try again later." },
    NOT_FOUND: { pt: "Dados não encontrados.", en: "No data found." },
    GENERIC: { pt: "Ocorreu um erro inesperado.", en: "An unexpected error occurred." },
  },
} as const;

// Utility Functions
export const getLastTwelveMonths = (): TimeInterval => {
  return DEFAULTS.TIME_INTERVAL;
};

export const getGenexpertResultType = (activeTab: ActiveTab): string => {
  return activeTab === "ultra" ? "Ultra 6 Cores" : "XDR 10 Cores";
};

export const getTabColor = (activeTab: ActiveTab): string => {
  return activeTab === "ultra" ? CHART_CONFIG.COLORS.ULTRA : CHART_CONFIG.COLORS.XDR;
};

export const formatDateRange = (timeInterval: TimeInterval, locale: Locale = "pt"): string => {
    const formatDate = (dateStr: string): string => {
        const date = new Date(dateStr);
        if (locale === "en") {
            return `${date.getDate()} ${MONTHS.en[date.getMonth()]} ${date.getFullYear()}`;
        }
        const months = [
            "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
            "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"
        ];
        return `${date.getDate()} de ${months[date.getMonth()]} de ${date.getFullYear()}`;
    };

    return `${formatDate(timeInterval.startDate)} ${tr(locale, "à", "to")} ${formatDate(timeInterval.endDate)}`;
};


// 0108140801/2018/000073

// inhar43763

// 0108050901/2018/000138

// inhar43840

// 0108050901/2025/153

// inhar43782