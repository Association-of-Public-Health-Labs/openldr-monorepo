import { vlGetList } from "@/lib/vl/api";
import { DISTRICT_CODES, PROVINCE_NAMES } from "@/lib/vl/districts";

export { DISTRICT_CODES, PROVINCE_NAMES };
import { intervalParam, type DateRange } from "@repo/design_system/lib/report/dates";
import { tr, type Locale } from "@repo/design_system/i18n/locale";
import type { ExcelSheet } from "@repo/design_system/lib/report/export/excel";
import { provinceKey, type ProvinceKey } from "@repo/design_system/lib/report/geo";
import { NO_DATA, suppressionBand, suppressionRate } from "@/lib/vl/suppression";
import type { SuppressionByProvince, TestedByFacility } from "@/lib/vl/types";
import { ENDPOINT, FACILITY_ENDPOINT } from "./constants";

export type MapProvince = { highlighted: boolean; highlightedColor: string; ratio: number };


const norm = (s: string | null | undefined) =>
  (s ?? "").normalize("NFD").replace(/[̀-ͯ]/g, "").trim().toLowerCase();

// `location` is the neutral name the API adds; older API versions only send `province`.
const labelOf = (row: SuppressionByProvince) => row.location ?? row.province;

export const fetchProvinces = (range: DateRange, token: string | null) =>
  vlGetList<SuppressionByProvince>(ENDPOINT, { interval_dates: intervalParam(range) }, token);

/**
 * An API without district mode ignores `disaggregation` and returns the province itself, with no
 * `location` field. Those rows are dropped: Tete, Inhambane and Manica each have a district of
 * the same name, which would otherwise take the province's figures.
 */
export const fetchDistricts = async (range: DateRange, province: string, token: string | null) => {
  const rows = await vlGetList<SuppressionByProvince>(
    ENDPOINT,
    { interval_dates: intervalParam(range), facility_type: "province", disaggregation: "true", province: [province] },
    token,
  );
  return rows.filter((row) => row.location !== undefined);
};

/** A district's health facilities (the clinic report's endpoint, at district level). */
export const fetchFacilities = (range: DateRange, province: string, district: string, token: string | null) =>
  vlGetList<TestedByFacility>(
    FACILITY_ENDPOINT,
    { interval_dates: intervalParam(range), facility_type: "district", disaggregation: "true", province: [province], district: [district] },
    token,
  );

/**
 * Rows are tagged with their level, so the card never draws one level's rows on the other's map.
 * With a district open, `facilities` holds its health facilities and `rows` the province's districts.
 */
export type MapData = {
  province: string | null;
  district: string | null;
  rows: SuppressionByProvince[];
  facilities: TestedByFacility[];
};

export async function fetchData(range: DateRange, province: string | null, district: string | null, token: string | null): Promise<MapData> {
  if (!province) return { province: null, district: null, rows: await fetchProvinces(range, token), facilities: [] };
  const rows = await fetchDistricts(range, province, token);
  if (!district) return { province, district: null, rows, facilities: [] };
  // The district as the API spells it (the map's name may differ in accents or case).
  const apiName = labelOf(rowFor(rows, district) ?? ({} as SuppressionByProvince)) ?? district;
  return { province, district, rows, facilities: await fetchFacilities(range, province, apiName, token) };
}

/** Totals of a district's facilities, for the table's last row. */
export const sumFacilities = (rows: TestedByFacility[]) => ({
  total: rows.reduce((n, r) => n + (r.total || 0), 0),
  suppressed: rows.reduce((n, r) => n + (r.suppressed || 0), 0),
  not_suppressed: rows.reduce((n, r) => n + (r.not_suppressed || 0), 0),
});

/** The facility table as a sheet: name, samples tested, under 1000 cp/ml and the suppression rate. */
export function toFacilityExcel(rows: TestedByFacility[], locale: Locale = "pt"): ExcelSheet {
  const rate = (r: { suppressed: number; not_suppressed: number }) => {
    const value = suppressionRate(r);
    return value === null ? "" : Number(value.toFixed(1));
  };
  const total = sumFacilities(rows);
  return {
    header: [
      tr(locale, "Unidade Sanitária", "Health Facility"),
      tr(locale, "Amostras Testadas", "Tested Samples"),
      tr(locale, "Amostras <1000 cp/ml", "Samples <1000 cp/ml"),
      tr(locale, "Supressão Viral (%)", "Viral Suppression (%)"),
    ],
    rows: [
      ...rows.map((r) => [r.requesting_facility, r.total, r.suppressed, rate(r)]),
      [tr(locale, "Total do distrito", "District total"), total.total, total.suppressed, rate(total)],
    ],
  };
}

export const rowFor = (rows: SuppressionByProvince[], name: string) =>
  rows.find((row) => labelOf(row) && norm(labelOf(row)) === norm(name));

export function toProvinceColors(rows: SuppressionByProvince[]) {
  const provinces: Partial<Record<ProvinceKey, MapProvince>> = {};
  const fillColors: Partial<Record<ProvinceKey, string>> = {};
  for (const name of PROVINCE_NAMES) {
    const key = provinceKey(name);
    if (!key) continue;
    const color = suppressionBand(suppressionRate(rowFor(rows, name))).color;
    // Not "highlighted": that class turns the labels white, unreadable on the light band colours.
    provinces[key] = { highlighted: false, highlightedColor: color, ratio: 1 };
    fillColors[key] = color;
  }
  return { provinces, fillColors };
}

/** Every district of the province gets a colour; districts without a row are "Sem dados". */
export function toDistrictColors(province: string, rows: SuppressionByProvince[]) {
  const codes = DISTRICT_CODES[province] ?? {};
  const districtRatios: Record<string, number> = {};
  const customColors: Record<string, string> = {};
  for (const [code, district] of Object.entries(codes)) {
    const row = rowFor(rows, district);
    districtRatios[district] = 1;
    customColors[code] = row ? suppressionBand(suppressionRate(row)).color : NO_DATA.color;
  }
  return { districtRatios, customColors };
}

/** Same sheet as before the drill-down; the columns are the provinces or the open province's districts. */
export function toExcel(rows: SuppressionByProvince[], locale: Locale = "pt"): ExcelSheet {
  const kept = rows.filter((r) => labelOf(r));
  const rate = (r: SuppressionByProvince) => {
    const value = suppressionRate(r);
    return value === null ? "" : Number(value.toFixed(1));
  };
  return {
    header: [tr(locale, "Motivo de Teste", "Test Reason"), ...kept.map((r) => labelOf(r) as string)],
    rows: [
      [tr(locale, "Rotina", "Routine"), ...kept.map((r) => r.routine)],
      [tr(locale, "Falência Terapêutica", "Treatment Failure"), ...kept.map((r) => r.treatment_failure)],
      [tr(locale, "Motivo não especificado", "Reason not specified"), ...kept.map((r) => r.reason_not_specified)],
      [tr(locale, "Supressão Viral", "Viral Suppression"), ...kept.map((r) => r.suppressed)],
      [tr(locale, "Taxa de Supressão (%)", "Suppression Rate (%)"), ...kept.map(rate)],
      [tr(locale, "Amostras Testadas", "Tested Samples"), ...kept.map((r) => r.total)],
    ],
  };
}
