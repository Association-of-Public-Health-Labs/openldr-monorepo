import axios from 'axios';
import { 
  API_CONFIG, 
  type Data, 
  type TimeInterval, 
  type ActiveTab,
  type ChartData,
  getGenexpertResultType 
} from './constants';
import { api } from '../../../../../config/api';
import { tr, type Locale } from '@repo/design_system/i18n/locale';
import { englishMonth } from '../i18n';

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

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

/**
 * Build API parameters for data request
 */
export const buildApiParams = (
  timeInterval: TimeInterval,
  activeTab: ActiveTab
): Record<string, any> => {
  const params: Record<string, any> = {
    interval_dates: `${timeInterval.startDate}, ${timeInterval.endDate}`
  };

  if (activeTab !== "Todos") {
    params.genexpert_result_type = getGenexpertResultType(activeTab);
  }

  return params;
};

/**
 * Retry mechanism with exponential backoff
 */
export const retryWithBackoff = async <T>(
  fn: () => Promise<T>,
  maxRetries: number = API_CONFIG.MAX_RETRIES,
  delays: number[] = API_CONFIG.RETRY_DELAYS
): Promise<T> => {
  let lastError: Error;

  for (let i = 0; i < maxRetries; i++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error as Error;
      
      if (i < maxRetries - 1) {
        const delay = delays[i] || delays[delays.length - 1];
        await new Promise(resolve => setTimeout(resolve, delay));
      }
    }
  }

  throw lastError!;
};

/**
 * Fetch key indicators data from API
 */
export const fetchKeyIndicatorsData = async (
  getToken: () => Promise<string | null>,
  timeInterval: TimeInterval,
  activeTab: ActiveTab
): Promise<Data[]> => {
  return retryWithBackoff(async () => {
    const token = await getToken();
    const params = buildApiParams(timeInterval, activeTab);

    const response = await api(token).get(API_CONFIG.ENDPOINT, {
      params,
      timeout: API_CONFIG.TIMEOUT
    });

    return response.data || [];
  });
};

// Portuguese month names mapping
const MONTH_NAMES_PT: Record<string, { full: string; short: string }> = {
  "January": { full: "Janeiro", short: "Jan" },
  "February": { full: "Fevereiro", short: "Fev" },
  "March": { full: "Março", short: "Mar" },
  "April": { full: "Abril", short: "Abr" },
  "May": { full: "Maio", short: "Mai" },
  "June": { full: "Junho", short: "Jun" },
  "July": { full: "Julho", short: "Jul" },
  "August": { full: "Agosto", short: "Ago" },
  "September": { full: "Setembro", short: "Set" },
  "October": { full: "Outubro", short: "Out" },
  "November": { full: "Novembro", short: "Nov" },
  "December": { full: "Dezembro", short: "Dez" },
};

/**
 * Convert month name to Portuguese (full or abbreviated)
 */
const formatMonthPT = (monthName: string, useShort: boolean, locale: Locale = 'pt'): string => {
  if (locale === 'en') {
    const english = englishMonth(monthName, useShort);
    if (english) return english;
  }
  const month = MONTH_NAMES_PT[monthName];
  if (month) {
    return useShort ? month.short : month.full;
  }
  // If already in Portuguese or unknown, try to shorten if needed
  if (useShort && monthName.length > 3) {
    return monthName.substring(0, 3);
  }
  return monthName;
};

/**
 * Get formatted month key for data (Portuguese, with year)
 */
const getMonthKey = (item: Data, useShort: boolean, locale: Locale = 'pt'): string => {
  return `${formatMonthPT(item.Month_Name, useShort, locale)} ${item.Year}`;
};

/**
 * Prepare chart data from API response
 */
export const prepareChartData = (data: Data[], locale: Locale = 'pt'): ChartData[] => {
  if (!data || data.length === 0) {
    return [];
  }

  const useShortNames = data.length > 12;

  return [
    // {
    //   Indicadores: "Amostras Registadas",
    //   ...data.reduce((acc, item) => {
    //     acc[getMonthKey(item, useShortNames, locale)] = item.Registered_Samples;
    //     return acc;
    //   }, {} as Record<string, number>)
    // },
    {
      Indicadores: tr(locale, "Amostras Analisadas", "Analysed samples"),
      ...data.reduce((acc, item) => {
        acc[getMonthKey(item, useShortNames, locale)] = item.Analysed_Samples;
        return acc;
      }, {} as Record<string, number>)
    },
    {
      Indicadores: tr(locale, "Resultados Positivos", "Positive results"),
      ...data.reduce((acc, item) => {
        acc[getMonthKey(item, useShortNames, locale)] = item.Detected_Samples;
        return acc;
      }, {} as Record<string, number>)
    },
    {
      Indicadores: tr(locale, "Resultados Negativos", "Negative results"),
      ...data.reduce((acc, item) => {
        acc[getMonthKey(item, useShortNames, locale)] = item.Not_Detected_Samples;
        return acc;
      }, {} as Record<string, number>)
    },
    {
      Indicadores: tr(locale, "Inválidos", "Invalid"),
      ...data.reduce((acc, item) => {
        acc[getMonthKey(item, useShortNames, locale)] = item.Invalid_Samples;
        return acc;
      }, {} as Record<string, number>)
    },
    {
      Indicadores: tr(locale, "Erros", "Errors"),
      ...data.reduce((acc, item) => {
        acc[getMonthKey(item, useShortNames, locale)] = item.Errors;
        return acc;
      }, {} as Record<string, number>)
    }
  ];
};

/**
 * Get column names from data with Portuguese month names
 * Shortens month names if there are more than 12 months
 */
export const getColumns = (data: Data[], locale: Locale = 'pt'): string[] => {
  const indicators = tr(locale, "Indicadores", "Indicators");
  if (!data || data.length === 0) {
    return [indicators];
  }
  
  const useShortNames = data.length > 12;
  
  return [
    indicators, 
    ...data.map(item => `${formatMonthPT(item.Month_Name, useShortNames, locale)} ${item.Year}`)
  ];
};

/**
 * Handle API errors with user-friendly messages
 */
export const handleApiError = (error: any, locale: Locale = 'pt'): string => {
  if (axios.isAxiosError(error)) {
    if (error.code === 'ECONNABORTED') {
      return tr(locale, "Tempo limite excedido. Tente novamente.", "Request timed out. Please try again.");
    } else if (error.response?.status === 404) {
      return tr(locale, "Dados não encontrados para o período selecionado.", "No data found for the selected period.");
    } else if (error.response?.status >= 500) {
      return tr(locale, "Erro no servidor. Tente novamente mais tarde.", "Server error. Please try again later.");
    } else if (error.message?.toLowerCase().includes('network')) {
      return tr(locale, "Erro de rede. Verifique sua conexão.", "Network error. Check your connection.");
    } else {
      return error.response?.data?.message || error.message || tr(locale, "Erro ao carregar dados", "Error loading data");
    }
  }

  return error instanceof Error ? error.message : tr(locale, "Erro desconhecido", "Unknown error");
};