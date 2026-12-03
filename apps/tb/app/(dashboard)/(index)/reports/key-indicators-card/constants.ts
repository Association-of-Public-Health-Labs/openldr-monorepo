import { tr, type Locale } from '@repo/design_system/i18n/locale';
import { formatDateLong, LAST_12_MONTHS, MENU_LABELS } from '../i18n';

// Utility Functions
export const getLastTwelveMonths = (): TimeInterval => {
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
};

export const getGenexpertResultType = (activeTab: ActiveTab): string | undefined => {
  switch (activeTab) {
    case 'Ultra':
      return 'Ultra 6 Cores';
    case 'XDR':
      return 'XDR 10 Cores';
    default:
      return undefined;
  }
};

export const formatDateInPortuguese = (dateString: string, locale: Locale = 'pt'): string => {
  return formatDateLong(dateString, locale);
};

export const getReportName = (locale: Locale = 'pt'): string => {
  return tr(locale, UI_CONFIG.REPORT_NAME);
};

// TypeScript Interfaces (need to be declared before utility functions use them)
export interface TimeInterval {
  startDate: string;
  endDate: string;
}

export type ActiveTab = 'Todos' | 'Ultra' | 'XDR';

export interface Data {
  Analysed_Samples: number;
  Detected_Samples: number;
  End_Date: string;
  Errors: number;
  Invalid_Samples: number;
  Lab: string;
  Month: number;
  Month_Name: string;
  Not_Detected_Samples: number;
  Registered_Samples: number;
  Start_Date: string;
  Type_Of_Result: string;
  Year: number;
}

export interface ReportState {
  timeInterval: TimeInterval;
  activeTab: ActiveTab;
  loading: boolean;
  error: string | null;
  data: Data[];
}

export interface ChartData {
  Indicadores: string;
  [key: string]: string | number;
}

// API Configuration
export const API_CONFIG = {
  ENDPOINT: '/tb/gx/summary/positivity_by_month/',
  TIMEOUT: 60000, // 60 seconds
  MAX_RETRIES: 3,
  RETRY_DELAYS: [1000, 2000, 4000] // Exponential backoff
};

// Default Values
export const DEFAULTS = {
  ACTIVE_TAB: 'Todos' as ActiveTab,
  TIME_INTERVAL: getLastTwelveMonths(),
  LOADING: false,
  ERROR: null as string | null,
  DATA: [] as Data[]
};

// Chart Configuration
export const CHART_CONFIG = {
  CHART_ID: 'key-indicators-chart',
  COLORS: {
    PRIMARY: '#1976d2',
    SECONDARY: '#dc004e',
    SUCCESS: '#2e7d32',
    WARNING: '#ed6c02',
    ERROR: '#d32f2f',
    INFO: '#0288d1'
  }
};

// UI Configuration
export const UI_CONFIG = {
  TABS: ['Todos', 'Ultra', 'XDR'],
  /** Display labels of TABS (same order); TABS stay the values sent back as the active tab. */
  TAB_LABELS: [{ pt: 'Todos', en: 'All' }, 'Ultra', 'XDR'],
  INDICATORS: [
    { pt: 'Amostras Registadas', en: 'Registered samples' },
    { pt: 'Amostras Analizadas', en: 'Analysed samples' },
    { pt: 'Resultados Positivos', en: 'Positive results' },
    { pt: 'Resultados Negativos', en: 'Negative results' },
    { pt: 'Inválidas', en: 'Invalid' },
    { pt: 'Erros', en: 'Errors' }
  ],
  REPORT_NAME: { pt: 'Principais Indicadores das Amostras', en: 'Key Sample Indicators' },
  TAB_OPTIONS: [
    { value: "ultra", label: "Ultra" },
    { value: "xdr", label: "XDR" },
] as const,
MAIN_CARD_OPTIONS: {
    HEIGHT: "auto",
    LAB_TYPE: "poc",
    REPORT_TYPE: "national",
    SUBTITLE: LAST_12_MONTHS,
} as const,
EXPORT_OPTIONS: {
    EXCEL_LABEL: MENU_LABELS.EXPORT_EXCEL,
    IMAGE_LABEL: MENU_LABELS.EXPORT_IMAGE,
    RESTART_LABEL: { pt: "Reiniciar o relatorio", en: "Reset report" },
} as const,
};
