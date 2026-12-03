import { tr, type Locale } from '@repo/design_system/i18n/locale';
import { formatLongDate } from '@repo/design_system/i18n/format';
import { MENU_LABELS } from '../i18n';

// API Configuration
export const API_CONFIG = {
  ENDPOINT: `${process.env.NEXT_PUBLIC_OPENLDR_API}/tb/gx/summary/positivity_by_month/`,
  TIMEOUT: 60000, // 60 seconds
  RETRY_ATTEMPTS: 3,
  RETRY_DELAY: 1000, // 1 second base delay
};

// Default Values
export const DEFAULTS = {
  TIME_INTERVAL: getLastTwelveMonths(),
  ACTIVE_TAB: 'ultra' as ActiveTab,
  REPORT_NAME: {
    ULTRA: { pt: 'Relatório de Amostras Testadas por Mês - Ultra', en: 'Tested Samples by Month - Ultra' },
    XDR: { pt: 'Relatório de Amostras Testadas por Mês - XDR', en: 'Tested Samples by Month - XDR' }
  }
};

// Chart Configuration
export const CHART_CONFIG = {
  CHART_ID: 'mtb-xpert-ultra-chart',
  HEIGHT: 350,
  Y_LABEL: { pt: 'Número de Casos', en: 'Number of cases' },
  COLORS: {
    ULTRA: ['#10b981', '#ef4444', '#f59e0b', '#6b7280'],
    XDR: ['#059669', '#dc2626', '#d97706', '#4b5563']
  }
};

// UI Configuration
export const UI_CONFIG = {
  MENU: MENU_LABELS,
  RESTART_LABEL: { pt: 'Reiniciar o relatorio', en: 'Reset report' },
  LOADING_MESSAGE: { pt: 'Carregando dados...', en: 'Loading data...' },
  ERROR_MESSAGES: {
    NETWORK: { pt: 'Erro de rede. Verifique sua conexão.', en: 'Network error. Check your connection.' },
    TIMEOUT: { pt: 'Tempo limite excedido. Tente novamente.', en: 'Request timed out. Please try again.' },
    SERVER: { pt: 'Erro do servidor. Tente novamente mais tarde.', en: 'Server error. Please try again later.' },
    NOT_FOUND: { pt: 'Dados não encontrados.', en: 'No data found.' },
    GENERIC: { pt: 'Ocorreu um erro inesperado.', en: 'An unexpected error occurred.' }
  },
  SUCCESS_MESSAGES: {
    EXCEL_EXPORT: { pt: 'Dados exportados para Excel com sucesso!', en: 'Data exported to Excel successfully!' },
    IMAGE_EXPORT: { pt: 'Gráfico exportado como imagem com sucesso!', en: 'Chart exported as image successfully!' }
  }
};

// TypeScript Interfaces
export interface ReportState {
  timeInterval: TimeInterval;
  activeTab: ActiveTab;
  loading: boolean;
  error: string | null;
  data: Data[];
  reportName: string;
}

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

export interface ChartData {
  month: string;
  detected: number;
  notDetected: number;
  invalid: number;
  errors: number;
  total: number;
}

export type ActiveTab = 'ultra' | 'xdr';

export interface TimeInterval {
  startDate: string;
  endDate: string;
}

// Utility Functions
export function getLastTwelveMonths(): TimeInterval {
  const endDate = new Date();
  const startDate = new Date();
  startDate.setFullYear(endDate.getFullYear() - 1);
  
  return {
    startDate: startDate.toISOString().split('T')[0],
    endDate: endDate.toISOString().split('T')[0]
  };
}

export function getGenexpertResultType(activeTab: ActiveTab): string {
  return activeTab === 'ultra' ? 'Ultra 6 Cores' : 'XDR 10 Cores';
}

export function formatDateInPortuguese(date: Date, locale: Locale = 'pt'): string {
  return formatLongDate(date, locale);
}

export function getReportName(activeTab: ActiveTab, locale: Locale = 'pt'): string {
  return tr(locale, activeTab === 'ultra' ? DEFAULTS.REPORT_NAME.ULTRA : DEFAULTS.REPORT_NAME.XDR);
}
