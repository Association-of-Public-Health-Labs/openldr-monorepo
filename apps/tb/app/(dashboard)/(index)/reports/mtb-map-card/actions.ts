import axios, { AxiosResponse } from "axios";
import { api } from "../../../../../config/api";
import {
    API_CONFIG,
    UI_CONFIG,
    MapData,
    TimeInterval,
    ActiveTab,
    ProvinceName,
    getGenexpertResultType,
    CHART_CONFIG
} from "./constants";
import { tr, type Locale } from "@repo/design_system/i18n/locale";

// =============================================================================
// TYPES
// =============================================================================

export interface ApiParams {
    interval_dates: string;
    genexpert_result_type: string;
    disaggregation?: string;
    facility_type?: string;
    province?: string;
    district?: string;
}

export interface MapChartData {
    [key: string]: { ratio: number };
}

// =============================================================================
// API FUNCTIONS
// =============================================================================

/**
 * Retry mechanism with exponential backoff
 */
export const retryWithBackoff = async <T>(
    fn: () => Promise<T>,
    maxRetries: number = API_CONFIG.RETRY_ATTEMPTS,
    baseDelay: number = API_CONFIG.RETRY_DELAY_BASE
): Promise<T> => {
    let lastError: Error;

    for (let attempt = 0; attempt <= maxRetries; attempt++) {
        try {
            return await fn();
        } catch (error) {
            lastError = error as Error;

            if (attempt === maxRetries) {
                throw lastError;
            }

            const delay = baseDelay * Math.pow(2, attempt);
            await new Promise(resolve => setTimeout(resolve, delay));
        }
    }

    throw lastError!;
};

/**
 * Build API parameters for map data requests
 */
export const buildApiParams = (
    timeInterval: TimeInterval,
    activeTab: ActiveTab,
    selectedProvince?: ProvinceName | null
): ApiParams => {
    const baseParams: ApiParams = {
        interval_dates: `${timeInterval.startDate}, ${timeInterval.endDate}`,
        genexpert_result_type: getGenexpertResultType(activeTab),
    };

    if (selectedProvince) {
        baseParams.disaggregation = "True";
        baseParams.facility_type = "province";
        baseParams.province = selectedProvince;
    }

    return baseParams;
};

/**
 * Fetch national map data
 */
export const fetchNationalMapData = async (
    token: string | null,
    timeInterval: TimeInterval,
    activeTab: ActiveTab
): Promise<MapData[]> => {

    const params = buildApiParams(timeInterval, activeTab);

    return retryWithBackoff(async () => {
        const response: AxiosResponse<MapData[]> = await api(token).get(
            API_CONFIG.ENDPOINT,
            {
                params,
                timeout: API_CONFIG.TIMEOUT,
            }
        );

        return response.data || [];
    });
};

/**
 * Fetch district data for selected province
 */
export const fetchDistrictData = async (
    token: string | null,
    timeInterval: TimeInterval,
    activeTab: ActiveTab,
    selectedProvince: ProvinceName
): Promise<MapData[]> => {
    const params = buildApiParams(timeInterval, activeTab, selectedProvince);

    return retryWithBackoff(async () => {
        const response: AxiosResponse<MapData[]> = await api(token).get(
            API_CONFIG.ENDPOINT,
            {
                params,
                timeout: API_CONFIG.TIMEOUT,
            }
        );

        return response.data || [];
    }, 2); // Fewer retries for district data
};

/**
 * Fetch the health facilities of a district. The API only applies the district filter
 * when the province is sent too.
 */
export const fetchFacilityData = async (
    token: string | null,
    timeInterval: TimeInterval,
    activeTab: ActiveTab,
    selectedProvince: ProvinceName,
    district: string
): Promise<MapData[]> => {
    const params: ApiParams = {
        ...buildApiParams(timeInterval, activeTab, selectedProvince),
        facility_type: "district",
        district,
    };

    return retryWithBackoff(async () => {
        const response: AxiosResponse<MapData[]> = await api(token).get(
            API_CONFIG.ENDPOINT,
            {
                params,
                timeout: API_CONFIG.TIMEOUT,
            }
        );

        return Array.isArray(response.data) ? response.data : [];
    }, 2);
};

// =============================================================================
// DATA PROCESSING FUNCTIONS
// =============================================================================

/** Positivity as on the map: positive results over tested samples (0 when nothing was tested). */
export const positivity = (item: Pick<MapData, "Detected" | "Tested_Samples">): number =>
    item.Tested_Samples > 0 ? item.Detected / item.Tested_Samples : 0;

/** Sum of the counts of a list of rows, for the table's total row. */
export const sumCounts = (rows: MapData[]) =>
    rows.reduce(
        (acc, r) => ({
            Tested_Samples: acc.Tested_Samples + (r.Tested_Samples || 0),
            Detected: acc.Detected + (r.Detected || 0),
            Not_Detected: acc.Not_Detected + (r.Not_Detected || 0),
            Invalid: acc.Invalid + (r.Invalid || 0),
            Errors: acc.Errors + (r.Errors || 0),
        }),
        { Tested_Samples: 0, Detected: 0, Not_Detected: 0, Invalid: 0, Errors: 0 }
    );

/**
 * Prepare national chart data for map visualization
 */
export const prepareNationalChartData = (data: MapData[]): MapChartData => {
    const chartData = data?.map((item) => ({
        province: CHART_CONFIG.PROVINCE_CODES[item?.Facility as keyof typeof CHART_CONFIG.PROVINCE_CODES],
        positivity: (item?.Detected / item?.Tested_Samples) || 0
    })) || [];

    return {
        tt: { ratio: (chartData?.find((item) => item.province === "tt")?.positivity || 0) },
        mp: { ratio: (chartData?.find((item) => item.province === "mp")?.positivity || 0) },
        mc: { ratio: (chartData?.find((item) => item.province === "mc")?.positivity || 0) },
        np: { ratio: (chartData?.find((item) => item.province === "np")?.positivity || 0) },
        cd: { ratio: (chartData?.find((item) => item.province === "cd")?.positivity || 0) },
        zb: { ratio: (chartData?.find((item) => item.province === "zb")?.positivity || 0) },
        ib: { ratio: (chartData?.find((item) => item.province === "ib")?.positivity || 0) },
        mn: { ratio: (chartData?.find((item) => item.province === "mn")?.positivity || 0) },
        sf: { ratio: (chartData?.find((item) => item.province === "sf")?.positivity || 0) },
        ns: { ratio: (chartData?.find((item) => item.province === "ns")?.positivity || 0) },
        gz: { ratio: (chartData?.find((item) => item.province === "gz")?.positivity || 0) },
    };
};

/**
 * Prepare district chart data for province visualization
 */
export const prepareDistrictChartData = (data: MapData[]): Record<string, number> => {
    if (!data || data.length === 0) {
        return {};
    }

    const districtRatios: Record<string, number> = {};

    data.forEach((item) => {
        if (item?.Facility && item?.Tested_Samples && item?.Not_Detected !== undefined) {
            const districtName = item.Facility;
            const ratio = item.Detected / item.Tested_Samples;

            // Ensure ratio is between 0 and 1
            const normalizedRatio = Math.max(0, Math.min(1, ratio));

            districtRatios[districtName] = normalizedRatio;
        }
    });

    return districtRatios;
};

/**
 * Prepare data for Excel export
 */
export const prepareMapDataForExcel = (data: MapData[]): Array<{
    Provincia: string;
    "Amostras Testadas": number;
    "Detectado": number;
    "Não Detectado": number;
    "Inválido": number;
    "Erros": number;
    "Taxa de Positividade": string;
    "Data Início": string;
    "Data Fim": string;
    "Tipo de Resultado": string;
}> => {
    return data.map((item) => ({
        Provincia: item.Facility,
        "Amostras Testadas": item.Tested_Samples,
        "Detectado": item.Detected,
        "Não Detectado": item.Not_Detected,
        "Inválido": item.Invalid,
        "Erros": item.Errors,
        "Taxa de Positividade": `${((item.Detected / item.Tested_Samples) * 100).toFixed(1)}%`,
        "Data Início": item.Start_Date,
        "Data Fim": item.End_Date,
        "Tipo de Resultado": item.Type_Of_Result,
    }));
};

// =============================================================================
// ERROR HANDLING
// =============================================================================

/**
 * Get user-friendly error message
 */
export const getErrorMessage = (error: any, locale: Locale = "pt"): string => {
    if (axios.isAxiosError(error)) {
        if (error.code === 'ECONNABORTED') {
            return tr(locale, UI_CONFIG.ERROR_MESSAGES.TIMEOUT);
        }
        if (error.response?.status === 404) {
            return tr(locale, UI_CONFIG.ERROR_MESSAGES.NOT_FOUND);
        }
        if (error.response?.status >= 500) {
            return tr(locale, UI_CONFIG.ERROR_MESSAGES.SERVER_ERROR);
        }
        if (!error.response) {
            return tr(locale, UI_CONFIG.ERROR_MESSAGES.NETWORK_ERROR);
        }
        return error.response?.data?.message || error.message || tr(locale, UI_CONFIG.ERROR_MESSAGES.GENERIC);
    }

    return error instanceof Error ? error.message : tr(locale, UI_CONFIG.ERROR_MESSAGES.GENERIC);
};

// =============================================================================
// UTILITY FUNCTIONS
// =============================================================================

/**
 * Get last twelve months time interval
 */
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