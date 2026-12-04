import { api } from "../../../../../config/api";
import { API_CONFIG } from "./constants";
import { AxiosError } from "axios";
import * as XLSX from "xlsx";
import { maskName } from "@repo/design_system/lib/mask-name";
import { formatDay, resultLabel, sexLabel } from "./patient-format";
import { tr, type Locale } from "@repo/design_system/i18n/locale";
import { getLocale } from "@repo/design_system/i18n/store";
import { MONTHS } from "@repo/design_system/i18n/format";

// ============================================================================
// TYPES
// ============================================================================

export type SearchMode = "facility" | "name" | "sample_type" | "result_type";

export interface TimeInterval {
  startDate: string;
  endDate: string;
}

export interface PatientRecord {
  request_id: string;
  first_name: string;
  last_name: string;
  age_in_years: number;
  sex_code: string;
  province: string;
  district: string;
  health_facility: string;
  facility_national_code: string;
  final_result: string;
  mtb_trace: string;
  rifampicin: string;
  specimen_source_desc: string;
  specimen_datetime: string;
  analysis_datetime: string;
  registered_datetime: string;
  authorised_datetime: string;
  specimen_source_code: string;
  analyzer_code: string;
  reject_reason: string | null;
  reject_remark: string | null;
  remarks: string | null;
  telephone: string | null;
}

export interface PaginatedResponse {
  status: string;
  page: number;
  per_page: number;
  total_count: number;
  total_pages: number;
  data: PatientRecord[];
}

export interface SearchFilters {
  healthFacility: string;
  firstName: string;
  surname: string;
  sampleType: string;
  resultType: string;
  genexpertResultType: string;
}

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

export const getLastTwelveMonths = (): TimeInterval => {
  const endDate = new Date();
  const startDate = new Date();
  startDate.setMonth(endDate.getMonth() - 11);
  startDate.setDate(1);
  const formatDate = (date: Date): string => date.toISOString().split("T")[0];
  return { startDate: formatDate(startDate), endDate: formatDate(endDate) };
};

export const formatDatePt = (dateString: string, locale: Locale = "pt"): string => {
  const date = new Date(dateString);
  const day = date.getDate().toString().padStart(2, "0");
  const month = MONTHS[locale][date.getMonth()];
  const year = date.getFullYear();
  return locale === "en" ? `${day} ${month} ${year}` : `${day} de ${month} de ${year}`;
};

// ============================================================================
// API FUNCTIONS
// ============================================================================

function getEndpointUrl(searchMode: SearchMode): string {
  const endpoints: Record<SearchMode, string> = {
    facility: API_CONFIG.PATIENTS_BY_FACILITY,
    name: API_CONFIG.PATIENTS_BY_NAME,
    sample_type: API_CONFIG.PATIENTS_BY_SAMPLE_TYPE,
    result_type: API_CONFIG.PATIENTS_BY_RESULT_TYPE,
  };
  return endpoints[searchMode];
}

function buildParams(
  searchMode: SearchMode,
  filters: SearchFilters,
  timeInterval: TimeInterval,
  page: number,
  perPage: number
): Record<string, any> {
  const params: Record<string, any> = {
    interval_dates: `${timeInterval.startDate},${timeInterval.endDate}`,
    page,
    per_page: perPage,
  };

  if (filters.genexpertResultType && filters.genexpertResultType !== "All") {
    params.genexpert_result_type = filters.genexpertResultType;
  }

  switch (searchMode) {
    case "facility":
      params.health_facility = filters.healthFacility;
      break;
    case "name":
      if (filters.firstName) params.first_name = filters.firstName;
      if (filters.surname) params.surname = filters.surname;
      break;
    case "sample_type":
      params.sample_type = filters.sampleType;
      if (filters.healthFacility) params.health_facility = filters.healthFacility;
      break;
    case "result_type":
      params.result_type = filters.resultType;
      if (filters.healthFacility) params.health_facility = filters.healthFacility;
      break;
  }

  return params;
}

class AccessRestrictedError extends Error {
  constructor(locale: Locale) {
    super(
      tr(
        locale,
        "Acesso restrito a utilizadores com permissao de Administrador.",
        "Access restricted to users with Administrator permission."
      )
    );
  }
}

export async function fetchPatients(
  searchMode: SearchMode,
  filters: SearchFilters,
  timeInterval: TimeInterval,
  page: number,
  perPage: number,
  token: string
): Promise<PaginatedResponse> {
  try {
    const url = getEndpointUrl(searchMode);
    const params = buildParams(searchMode, filters, timeInterval, page, perPage);

    const response = await api(token).get(url, {
      params,
      paramsSerializer: { indexes: null },
      timeout: API_CONFIG.TIMEOUT,
    });

    // Handle error responses that come with 200 status (like 403 from API)
    if (response.data?.status === "error") {
      const code = response.data.code || 500;
      const locale = getLocale();
      if (code === 403) throw new AccessRestrictedError(locale);
      throw new Error(response.data.message || tr(locale, "Ocorreu um erro.", "An error occurred."));
    }

    return {
      status: response.data.status || "success",
      page: response.data.page || page,
      per_page: response.data.per_page || perPage,
      total_count: response.data.total_count || 0,
      total_pages: response.data.total_pages || 0,
      data: response.data.data || [],
    };
  } catch (error) {
    if (error instanceof AccessRestrictedError) {
      throw error;
    }
    const errorMessage =
      error instanceof AxiosError
        ? error.response?.data?.message || error.message
        : error instanceof Error
          ? error.message
          : tr(getLocale(), "Ocorreu um erro.", "An error occurred.");
    throw new Error(errorMessage);
  }
}

// Rows per request when the export collects every page of a search, and requests in flight at once.
const EXPORT_PAGE_SIZE = 1000;
const EXPORT_PARALLEL = 4;

/** Every record of a search (all pages), for the Excel export. */
export async function fetchAllPatients(
  searchMode: SearchMode,
  filters: SearchFilters,
  timeInterval: TimeInterval,
  token: string
): Promise<PatientRecord[]> {
  const first = await fetchPatients(searchMode, filters, timeInterval, 1, EXPORT_PAGE_SIZE, token);
  const records = [...first.data];
  for (let page = 2; page <= first.total_pages; page += EXPORT_PARALLEL) {
    const pages = Array.from({ length: Math.min(EXPORT_PARALLEL, first.total_pages - page + 1) }, (_, i) => page + i);
    const results = await Promise.all(
      pages.map((n) => fetchPatients(searchMode, filters, timeInterval, n, EXPORT_PAGE_SIZE, token))
    );
    results.forEach((r) => records.push(...r.data));
  }
  return records;
}

// ============================================================================
// VALIDATION
// ============================================================================

export function validateFilters(
  searchMode: SearchMode,
  filters: SearchFilters,
  locale: Locale = "pt"
): string | null {
  switch (searchMode) {
    case "facility":
      if (!filters.healthFacility.trim())
        return tr(locale, "Escolha a Unidade Sanitária.", "Choose the health facility.");
      break;
    case "name":
      if (!filters.firstName.trim() && !filters.surname.trim())
        return tr(locale, "Preencha pelo menos o primeiro nome ou o apelido.", "Fill in at least the first name or the surname.");
      break;
    case "sample_type":
      if (!filters.sampleType) return tr(locale, "Selecione o tipo de amostra.", "Select the sample type.");
      break;
    case "result_type":
      if (!filters.resultType) return tr(locale, "Selecione o tipo de resultado.", "Select the result type.");
      break;
  }
  return null;
}

// ============================================================================
// EXCEL EXPORT
// ============================================================================

/** The records in the user's language, as in the table; names masked when `hideNames` is on. */
export function exportPatientsToExcel(
  data: PatientRecord[],
  reportName: string,
  hideNames = false,
  locale: Locale = "pt"
): void {
  if (!data || data.length === 0) return;

  const h = (pt: string, en: string) => tr(locale, pt, en);
  const exportData = data.map((p) => {
    const name = `${p.first_name || ""} ${p.last_name || ""}`.trim();
    return {
      [h("Nome", "Name")]: hideNames ? maskName(name) : name,
      [h("Idade", "Age")]: p.age_in_years,
      [h("Sexo", "Sex")]: sexLabel(p.sex_code, locale),
      [h("Província", "Province")]: p.province,
      [h("Distrito", "District")]: p.district,
      [h("Unidade Sanitária", "Health Facility")]: p.health_facility,
      [h("Resultado de Xpert", "Xpert Result")]: resultLabel(p.final_result, locale).label,
      [h("Tipo de Amostra", "Sample Type")]: p.specimen_source_desc,
      [h("Data de Colheita", "Collection Date")]: formatDay(p.specimen_datetime, locale),
      [h("Data de Análise", "Analysis Date")]: formatDay(p.analysis_datetime, locale),
    };
  });

  const worksheet = XLSX.utils.json_to_sheet(exportData);

  // Set column widths
  worksheet["!cols"] = [
    { wch: 25 },
    { wch: 8 },
    { wch: 12 },
    { wch: 18 },
    { wch: 18 },
    { wch: 25 },
    { wch: 28 },
    { wch: 15 },
    { wch: 15 },
    { wch: 15 },
  ];

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, tr(locale, "Pacientes", "Patients"));

  const timestamp = new Date().toISOString().split("T")[0];
  XLSX.writeFile(workbook, `${reportName}_${timestamp}.xlsx`);
}
