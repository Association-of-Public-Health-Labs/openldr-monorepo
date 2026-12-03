// import axios, { AxiosError } from "axios";
// import { API_CONFIG, CHART_CONFIG } from "./constants";
// import { api } from "../../../../../config/api";

// // ============================================================================
// // TYPES
// // ============================================================================

// export type Data = {
//   Testing_Facility: string;
//   Testing_Facility_code: string;
//   Rejected_Samples: number;
//   Isuficient_Specimen: number;
//   Specimen_Not_Received: number;
//   Specimen_Unsuitable_For_Testing: number;
//   Equipment_Failure: number;
//   Repeat_Specimen_Collection: number;
//   Specimen_Not_Labeled: number;
//   Laboratory_Acident: number;
//   Missing_Reagent: number;
//   Double_Registration: number;
//   Technical_Error: number;
//   Other: number;
//   Start_Date: string;
//   End_Date: string;
//   Type_Of_Result: string;
//   Lab_Type: string;
//   Facilities: string[];
// }

// export interface FacilityOptions {
//   value: string;
//   label: string;
//   district: string;
//   province: string;
// }

// export interface TimeInterval {
//   startDate: string;
//   endDate: string;
// }

// export interface PatientDataParams {
//   interval_dates: string;
//   province: string;
//   district: string;
//   health_facility: string;
//   genexpert_result_type: string;
// }

// export interface ChartData {
//   labels: string[];
//   series: Array<{
//     name: string;
//     data: number[];
//     group: string;
//   }>;
// }

// export type FacilityType = "province" | "district" | "clinic" | "patients";
// export type ActiveTab = "ultra" | "xdr";

// // ============================================================================
// // UTILITY FUNCTIONS
// // ============================================================================

// /**
//  * Get the last 12 months date range
//  */
// export const getLastTwelveMonths = (): TimeInterval => {
//   const endDate = new Date();
//   const startDate = new Date();
//   startDate.setMonth(endDate.getMonth() - 11);
//   startDate.setDate(1);
  
//   const formatDate = (date: Date): string => {
//     return date.toISOString().split('T')[0];
//   };

//   return {
//     startDate: formatDate(startDate),
//     endDate: formatDate(endDate)
//   };
// };

// /**
//  * Get Genexpert result type based on active tab
//  */
// export const getGenexpertResultType = (activeTab: ActiveTab): string => {
//   const resultTypes = {
//     ultra: "Ultra 6 Cores",
//     xdr: "XDR 10 Cores"
//   } as const;
  
//   return resultTypes[activeTab];
// };

// /**
//  * Get report name based on active tab
//  */
// export const getReportName = (activeTab: ActiveTab): string => {
//   const reportNames = {
//     ultra: "Amostras Rejeitadas Xpert MTB Ultra",
//     xdr: "Amostras Rejeitadas Xpert MTB XDR"
//   } as const;
  
//   return reportNames[activeTab];
// };

// /**
//  * Get next facility type in the hierarchy
//  */
// export const getNextFacilityType = (currentType: FacilityType): FacilityType => {
//   const facilityTypeHierarchy: Record<FacilityType, FacilityType> = {
//     province: "district",
//     district: "clinic",
//     clinic: "province", // Reset to province for demo
//     patients: "province"
//   };
  
//   return facilityTypeHierarchy[currentType];
// };

// // ============================================================================
// // API FUNCTIONS
// // ============================================================================

// /**
//  * Build API parameters for facility data request
//  */
// export const buildApiParams = (
//   timeInterval: TimeInterval,
//   activeTab: ActiveTab,
//   facilities: FacilityOptions[],
//   facilityType: FacilityType,
//   disaggregation: boolean
// ): Record<string, any> => {
//   const baseParams = {
//     interval_dates: `${timeInterval.startDate},${timeInterval.endDate}`,
//     genexpert_result_type: getGenexpertResultType(activeTab),
//     disaggregation: disaggregation ? "True" : "False"
//   };

//   const facilityParams = {
//     ...(facilityType === "province" || facilityType === "district") && {
//       province: facilities.map(facility => facility.province)
//     },
//     ...(facilityType === "district" && {
//       province: facilities.map(facility => facility.province),
//     }),
//     ...(facilityType === "clinic" && {
//       province: facilities.map(facility => facility.province),
//       district: facilities.map(facility => facility.district),
//       facility_type: "health_facility"
//     }),
//   };

//   return { ...baseParams, ...facilityParams };
// };

// /**
//  * Fetch facility data from API
//  */
// export const fetchFacilityData = async (
//   params: Record<string, any>,
//   token: string
// ): Promise<Data[]> => {
//   try {
//     const response = await api(token).get(API_CONFIG.BASE_URL, {
//       params,
//       paramsSerializer: { indexes: null },
//       timeout: API_CONFIG.TIMEOUT
//     });

//     if (!response.data?.length) {
//       return [];
//     }

//     return response.data;
//   } catch (error) {
//     const errorMessage = error instanceof AxiosError
//       ? error.response?.data?.message || error.message
//       : error instanceof Error ? error.message : "An error occurred";
    
//     console.error("Error fetching facility data:", errorMessage);
//     throw new Error(errorMessage);
//   }
// };

// /**
//  * Fetch patient data from API
//  */
// export const fetchPatientData = async (params: PatientDataParams, token: string): Promise<any[]> => {
//   try {
//     const queryParams = new URLSearchParams({
//       disaggregation: "True",
//       interval_dates: params.interval_dates,
//       province: params.province,
//       district: params.district,
//       health_facility: params.health_facility,
//       genexpert_result_type: params.genexpert_result_type,
//     });

//     const response = await api(token).get(
//       `${API_CONFIG.BASE_URL}?${queryParams.toString()}`,
//       {
//         params: queryParams,
//         paramsSerializer: { indexes: null },
//         timeout: API_CONFIG.TIMEOUT  
//       }
//     );

//     if (!response.data?.length) {
//       return [];
//     }

//     return response.data;
//   } catch (error) {
//     console.error("Error fetching patient data:", error);
//     throw error;
//   }
// };

// // ============================================================================
// // DATA TRANSFORMATION FUNCTIONS
// // ============================================================================

// /**
//  * Prepare chart data from API response
//  */

// export const prepareChartData = (data: Data[], locale: Locale = "pt") => {
//   if (data.length === 0) {
//     return { labels: [], series: [] };
//   }

//   const labels = data.map(item => item.Testing_Facility);
//   const series = [{
//     name: 'Amostra Insuficiente',
//     data: data.map(item => item.Isuficient_Specimen),
//     group: 'apexcharts-axis-0'
//   }, {
//     name: 'Amostra Não Recebida',
//     data: data.map(item => item.Specimen_Not_Received),
//     group: 'apexcharts-axis-0'
//   }, {
//     name: 'Amostra Inadequada para Teste',
//     data: data.map(item => item.Specimen_Unsuitable_For_Testing),
//     group: 'apexcharts-axis-0'
//   }, {
//     name: 'Falha de Equipamento',
//     data: data.map(item => item.Equipment_Failure),
//     group: 'apexcharts-axis-0'
//   }, {
//     name: 'Amostra Não Etiquetada',
//     data: data.map(item => item.Specimen_Not_Labeled),
//     group: 'apexcharts-axis-0'
//   }, {
//     name: 'Acidente no Laboratório',
//     data: data.map(item => item.Laboratory_Acident),
//     group: 'apexcharts-axis-0'
//   }, {
//     name: 'Reagente Ausente',
//     data: data.map(item => item.Missing_Reagent),
//     group: 'apexcharts-axis-0'
//   }, {
//     name: 'Duplicação de Registo',
//     data: data.map(item => item.Double_Registration),
//     group: 'apexcharts-axis-0'
//   }, {
//     name: 'Erro Técnico',
//     data: data.map(item => item.Technical_Error),
//     group: 'apexcharts-axis-0'
//   }, {
//     name: 'Amostra Repetida',
//     data: data.map(item => item.Repeat_Specimen_Collection),
//     group: 'apexcharts-axis-0'
//   }, {
//     name: 'Outro',
//     data: data.map(item => item.Other),
//     group: 'apexcharts-axis-0'
//   }];

//   return { labels, series };
// };


// /**
//  * Create new facility options from clicked label
//  */
// export const createFacilityOptions = (
//   label: string,
//   currentFacilityType: FacilityType,
//   currentFacilities: FacilityOptions[]
// ): FacilityOptions => {
//   const currentFacility = currentFacilities[0];
  
//   return {
//     value: label,
//     label,
//     district: currentFacilityType === "district" ? label : currentFacility?.district || "",
//     province: currentFacilityType === "province" ? label : currentFacility?.province || ""
//   };
// };


import { AxiosError } from "axios";
import { tr, type Locale, type Localized } from "@repo/design_system/i18n/locale";
import { API_CONFIG, CHART_CONFIG } from "./constants";
import { api } from "../../../../../config/api";

// ============================================================================
// TYPES
// ============================================================================

export type Data = {
  Testing_Facility: string;
  Testing_Facility_code: string;
  Rejected_Samples: number;
  Isuficient_Specimen: number;
  Specimen_Not_Received: number;
  Specimen_Unsuitable_For_Testing: number;
  Equipment_Failure: number;
  Repeat_Specimen_Collection: number;
  Specimen_Not_Labeled: number;
  Laboratory_Acident: number;
  Missing_Reagent: number;
  Double_Registration: number;
  Technical_Error: number;
  Other: number;
  Start_Date: string;
  End_Date: string;
  Type_Of_Result: string;
  Lab_Type: string;
  Facilities: string[];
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
    ultra: { pt: "Amostras Rejeitadas Xpert MTB Ultra", en: "Rejected Samples Xpert MTB Ultra" },
    xdr: { pt: "Amostras Rejeitadas Xpert MTB XDR", en: "Rejected Samples Xpert MTB XDR" }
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

  const facilityParams = {
    ...(facilityType === "province" || facilityType === "district") && {
      province: facilities.map(facility => facility.province)
    },
    ...(facilityType === "district" && {
      province: facilities.map(facility => facility.province),
    }),
    ...(facilityType === "clinic" && {
      province: facilities.map(facility => facility.province),
      district: facilities.map(facility => facility.district),
      facility_type: "health_facility"
    }),
  };

  console.log("baseParams-rejected-samples-by-lab-and-reason", { ...baseParams, ...facilityParams })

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

    console.log("response-rejected-samples-by-lab-and-reason", response.data, params)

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

  // const labels = data.map(item => item.Testing_Facility);
  // const series = [{
  //   name: CHART_CONFIG.SERIES_NAME,
  //   data: data.map(item => item.Rejected_Samples),
  //   group: 'apexcharts-axis-0'
  // }];

  const labels = data.map(item => item.Testing_Facility);
  const series = [{
    name: tr(locale, 'Amostra Insuficiente', 'Insufficient Sample'),
    data: data.map(item => item.Isuficient_Specimen),
    group: 'apexcharts-axis-0'
  }, {
    name: tr(locale, 'Amostra Não Recebida', 'Sample Not Received'),
    data: data.map(item => item.Specimen_Not_Received),
    group: 'apexcharts-axis-0'
  }, {
    name: tr(locale, 'Amostra Inadequada para Teste', 'Sample Unsuitable for Testing'),
    data: data.map(item => item.Specimen_Unsuitable_For_Testing),
    group: 'apexcharts-axis-0'
  }, {
    name: tr(locale, 'Falha de Equipamento', 'Equipment Failure'),
    data: data.map(item => item.Equipment_Failure),
    group: 'apexcharts-axis-0'
  }, {
    name: tr(locale, 'Amostra Não Etiquetada', 'Sample Not Labelled'),
    data: data.map(item => item.Specimen_Not_Labeled),
    group: 'apexcharts-axis-0'
  }, {
    name: tr(locale, 'Acidente no Laboratório', 'Laboratory Accident'),
    data: data.map(item => item.Laboratory_Acident),
    group: 'apexcharts-axis-0'
  }, {
    name: tr(locale, 'Reagente Ausente', 'Missing Reagent'),
    data: data.map(item => item.Missing_Reagent),
    group: 'apexcharts-axis-0'
  }, {
    name: tr(locale, 'Duplicação de Registo', 'Double Registration'),
    data: data.map(item => item.Double_Registration),
    group: 'apexcharts-axis-0'
  }, {
    name: tr(locale, 'Erro Técnico', 'Technical Error'),
    data: data.map(item => item.Technical_Error),
    group: 'apexcharts-axis-0'
  }, {
    name: tr(locale, 'Amostra Repetida', 'Repeat Sample Collection'),
    data: data.map(item => item.Repeat_Specimen_Collection),
    group: 'apexcharts-axis-0'
  }, {
    name: tr(locale, 'Outro', 'Other'),
    data: data.map(item => item.Other),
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