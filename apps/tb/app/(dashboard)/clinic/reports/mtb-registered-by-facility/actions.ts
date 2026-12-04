import axios, { AxiosError } from "axios";
import { API_CONFIG, CHART_CONFIG } from "./constants";
import { api } from "../../../../../config/api";
import { tr, type Locale } from "@repo/design_system/i18n/locale";

// ============================================================================
// TYPES
// ============================================================================

export interface Data {
    Facility: string;
    Registered_Samples: number;
    Start_Date: string;
    End_Date: string;
    Disaggregation: boolean;
    Facility_Type: string;
    Type_Of_Result: string;
    Role: string
}

export interface FacilityOptions {
    value: string;
    label: string;
    district: string;
    province: string;
}

export interface TimeInterval {
    startDate: string;
    endDate: string;
}

export interface PatientDataParams {
    interval_dates: string;
    province: string;
    district: string;
    health_facility: string;
    genexpert_result_type: string;
}

export interface ChartData {
    labels: string[];
    series: Array<{
        name: string;
        data: number[];
        group: string;
    }>;
}

export type FacilityType = "province" | "district" | "clinic" | "patients";
export type ActiveTab = "ultra" | "xdr";

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

/**
 * Get the last 12 months date range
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

/**
 * Get Genexpert result type based on active tab
 */
export const getGenexpertResultType = (activeTab: ActiveTab): string => {
    const resultTypes = {
        ultra: "Ultra 6 Cores",
        xdr: "XDR 10 Cores"
    } as const;

    return resultTypes[activeTab];
};

/**
 * Get report name based on active tab
 */
export const getReportName = (activeTab: ActiveTab, locale: Locale = "pt"): string => {
    const reportNames = {
        ultra: { pt: "Amostras Registadas Ultra", en: "Registered Samples Ultra" },
        xdr: { pt: "Amostras Registadas XDR", en: "Registered Samples XDR" }
    } as const;

    return tr(locale, reportNames[activeTab]);
};

/**
 * Get next facility type in the hierarchy
 */
export const getNextFacilityType = (currentType: FacilityType): FacilityType => {
    const facilityTypeHierarchy: Record<FacilityType, FacilityType> = {
        province: "district",
        district: "clinic",
        clinic: "province", // Reset to province for demo
        patients: "province"
    };

    return facilityTypeHierarchy[currentType];
};

// ============================================================================
// API FUNCTIONS
// ============================================================================

/**
 * Build API parameters for facility data request
 */
export const buildApiParams = (
    timeInterval: TimeInterval,
    activeTab: ActiveTab,
    facilities: FacilityOptions[],
    facilityType: FacilityType,
    disaggregation: boolean
): Record<string, any> => {
    const baseParams: Record<string, any> = {
        interval_dates: `${timeInterval.startDate},${timeInterval.endDate}`,
        genexpert_result_type: getGenexpertResultType(activeTab),
        disaggregation: disaggregation ? "True" : "False"
    };

    const facilityParams: Record<string, any> = {};

    // Only include parameters relevant to the current facility type
    if (facilityType === "province") {
        if (facilities.length > 0) {
            facilityParams.province = facilities.map(facility => facility.province || facility.value);
        }
    } else if (facilityType === "district") {
        if (facilities.length > 0) {
            const provinceValues = facilities.map(facility => facility.province || facility.value).filter(Boolean);
            if (provinceValues.length > 0) {
                facilityParams.province = provinceValues;
            }
            const districtValues = facilities.map(facility => facility.district).filter(Boolean);
            if (districtValues.length > 0) {
                facilityParams.district = districtValues;
            }
        }
    } else if (facilityType === "clinic") {
        if (facilities.length > 0) {
            const provinceValues = facilities.map(facility => facility.province || facility.value).filter(Boolean);
            if (provinceValues.length > 0) {
                facilityParams.province = provinceValues;
            }
            const districtValues = facilities.map(facility => facility.district).filter(Boolean);
            if (districtValues.length > 0) {
                facilityParams.district = districtValues;
            }
            facilityParams.clinic = facilities.map(facility => facility.value);
        }
    }

    return { ...baseParams, ...facilityParams };
};

/**
 * Fetch facility data from API
 */
export const fetchFacilityData = async (
    params: Record<string, any>,
    token: string
): Promise<Data[]> => {
    try {
        const response = await api(token).get(API_CONFIG.BASE_URL, {
            params,
            paramsSerializer: { indexes: null },
            timeout: API_CONFIG.TIMEOUT
        });

        if (!response.data?.length) {
            return [];
        }

        return response.data;
    } catch (error) {
        const errorMessage = error instanceof AxiosError
            ? error.response?.data?.message || error.message
            : error instanceof Error ? error.message : "An error occurred";

        console.error("Error fetching facility data:", errorMessage);
        throw new Error(errorMessage);
    }
};

/**
 * Fetch patient data from API
 */
export const fetchPatientData = async (params: PatientDataParams, token: string): Promise<any[]> => {
    try {
        const queryParams = new URLSearchParams({
            disaggregation: "True",
            interval_dates: params.interval_dates,
            province: params.province,
            district: params.district,
            health_facility: params.health_facility,
            genexpert_result_type: params.genexpert_result_type,
        });

        const response = await api(token).get(
            `${API_CONFIG.BASE_URL}?${queryParams.toString()}`,
            {
                params: queryParams,
                paramsSerializer: { indexes: null },
                timeout: API_CONFIG.TIMEOUT
            }
        );

        if (!response.data?.length) {
            return [];
        }

        return response.data;
    } catch (error) {
        console.error("Error fetching patient data:", error);
        throw error;
    }
};

// ============================================================================
// DATA TRANSFORMATION FUNCTIONS
// ============================================================================

/**
 * Prepare chart data from API response
 */
export const prepareChartData = (data: Data[], locale: Locale = "pt"): ChartData => {
    if (!data?.length) {
        return { labels: [], series: [] };
    }

    const labels = data.map(item => item.Facility);
    const series = [{
        name: tr(locale, CHART_CONFIG.SERIES_NAME),
        data: data.map(item => item.Registered_Samples),
        group: 'apexcharts-axis-0'
    }];

    return { labels, series };
};

/**
 * Create new facility options from clicked label
 */
export const createFacilityOptions = (
    label: string,
    currentFacilityType: FacilityType,
    currentFacilities: FacilityOptions[]
): FacilityOptions => {
    const currentFacility = currentFacilities[0];

    return {
        value: label,
        label,
        district: currentFacilityType === "district" ? label : currentFacility?.district || "",
        province: currentFacilityType === "province" ? label : currentFacility?.province || ""
    };
};

export const getFacilityProperty = (facilityType: FacilityType, label: string, locale: Locale = "pt") => {
    const facilityMap = {
      province: { pt: 'Provincia', en: 'Province' },
      district: { pt: 'Distrito', en: 'District' },
      clinic: { pt: 'Unidade de Sanitária', en: 'Health facility' },
    };
  
    return { [tr(locale, facilityMap[facilityType])]: label };
};