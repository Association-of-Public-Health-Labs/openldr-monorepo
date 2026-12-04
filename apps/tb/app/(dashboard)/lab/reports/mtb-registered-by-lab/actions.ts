import { AxiosError } from "axios";
import { tr, type Locale, type Localized } from "@repo/design_system/i18n/locale";
import { API_CONFIG, CHART_CONFIG } from "./constants";
import { api } from "../../../../../config/api";

// ============================================================================
// TYPES
// ============================================================================
export type Data = {
  End_Date: string;
  Lab_Type: string;
  Resgistered_Samples: number;
  Start_Date: string;
  Testing_Facility: string;
  Type_Of_Result: string;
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
export type LabType = "All" | "Conventional" | "Point_Of_Care";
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
  startDate.setMonth(endDate.getMonth() - 11);
  startDate.setDate(1);
  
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
  const reportNames: Record<ActiveTab, Localized> = {
    ultra: { pt: "Amostras Registadas Xpert MTB Ultra", en: "Registered Samples Xpert MTB Ultra" },
    xdr: { pt: "Amostras Registadas Xpert MTB XDR", en: "Registered Samples Xpert MTB XDR" }
  };
  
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
  const baseParams = {
    interval_dates: `${timeInterval.startDate},${timeInterval.endDate}`,
    genexpert_result_type: getGenexpertResultType(activeTab),
    disaggregation: disaggregation ? "True" : "False"
  };

  const districtValues = [...new Set(facilities.map(facility => facility.district).filter(district => district != null && district != ""))]
  const provinceValues = [...new Set(facilities.map(facility => facility.province).filter(province => province != null && province != ""))]
  
  return { 
    ...baseParams, 
    ...(districtValues?.length > 0 && {district: districtValues}),
    ...(provinceValues?.length > 0 && {province: provinceValues}),
  };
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
      paramsSerializer: { 
        indexes: null 
      },
      timeout: API_CONFIG.TIMEOUT
    });
    console.log("params-registered-by-lab", params)
    console.log("response-registered-by-lab", response.data)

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

  const labels = data.map(item => item.Testing_Facility);
  const series = [{
    name: tr(locale, CHART_CONFIG.SERIES_NAME, CHART_CONFIG.SERIES_NAME_EN),
    data: data.map(item => item.Resgistered_Samples),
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

export async function fetchLabsFromApi(token: string) {
  const response = await api(token).get(`${process.env.NEXT_PUBLIC_OPENLDR_API}/dict/facilities/province/districts/`);
  return response.data;
}
