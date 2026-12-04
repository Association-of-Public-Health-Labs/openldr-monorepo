import { describe, expect, it, vi } from "vitest";

vi.mock("../../app/atoms/maps/Provinces", () => ({
  GAZA_DISTRICT_CODES: {}, NIASSA_DISTRICT_CODES: {}, CABO_DELGADO_DISTRICT_CODES: {}, NAMPULA_DISTRICT_CODES: {},
  ZAMBEZIA_DISTRICT_CODES: {}, TETE_DISTRICT_CODES: {}, MANICA_DISTRICT_CODES: {}, SOFALA_DISTRICT_CODES: {},
  INHAMBANE_DISTRICT_CODES: {}, MAPUTO_PROVINCIA_DISTRICT_CODES: {}, MAPUTO_CIDADE_DISTRICT_CODES: {},
}));
import { formatDatePt, formatPeriodPt, formatRangePt, lastYear, monthLabel } from "./dates";
import { trendOf } from "./format";
import { statusOf, tatLabel, TAT_CLASSES } from "./tat";
import { kpiDocs, kpiFigures, kpiSheet } from "./kpi-detail";
import { drillSubtitle } from "./drill";
import { errorMessage } from "./api";
import { facilityHint } from "./facility";
import { pageSummary } from "./patients-search";
import { localizeReports, formatSize } from "./nextcloud";
import { unitLabel, NATIONAL } from "./transport/data";
import { localizeWeeks, recentWeeks, weekLabel, weekRangeLabel } from "../weeks";
import { toExcel } from "../../app/organisms/report/transport/actions";
import { monthLabels } from "../../app/molecules/charts/ConnectivityHeatmap";

describe("English labels (locale 'en')", () => {
  it("dates", () => {
    expect(monthLabel(2026, 10, "en")).toBe("Oct/26");
    expect(formatDatePt("2026-01-01", "en")).toBe("01 January 2026");
    expect(formatRangePt({ start: "2025-10-13", end: "2026-10-13" }, "en")).toBe("13 October 2025 to 13 October 2026");
    const today = new Date(2026, 9, 13);
    expect(formatPeriodPt(lastYear(today), today, "en")).toBe("Last 12 months");
  });

  it("trend, TAT and KPI drawer", () => {
    expect(trendOf({ previous: 12, last: 10.5 }, "days", { locale: "en" })).toMatchObject({ value: "−1.5 days", caption: "vs previous month" });
    expect(statusOf([0, 0, 0, 5], "en").label).toBe("Critical");
    expect(tatLabel(TAT_CLASSES[0], "en")).toBe("<7 days");
    const figures = kpiFigures(
      { kind: "count", months: [{ year: 2026, month: 1 }, { year: 2026, month: 2 }], data: [1, 2], value: 3, trend: null, format: String },
      new Date(2026, 5, 1),
      "en",
    );
    expect(figures.map((f) => f.label)).toEqual(["Period total", "Monthly mean", "Highest month", "Lowest month"]);
    expect(figures[2]?.note).toBe("Feb/26");
    expect(kpiSheet("Tests", [], [], [], "en").header[0]).toBe("Month");
    expect(kpiDocs("rate", [], "en")[0]).toContain("best and worst months");
  });

  it("drill, errors, facility hint, patients", () => {
    const state = { filterType: "district" as const, names: ["Chókwè"], disaggregation: false, trail: [] };
    expect(drillSubtitle({ start: "2026-01-01", end: "2026-01-31" }, state, (r) => formatRangePt(r, "en"), "en")).toBe(
      "01 January 2026 to 31 January 2026 | District: Chókwè",
    );
    expect(errorMessage(500, "en")).toBe("A server error occurred. Please try again.");
    expect(facilityHint("health_facility", "user", "en")).toBe("The patient list is available to Administrators only.");
    expect(pageSummary({ data: [], page: 2, per_page: 50, total_count: 120, total_pages: 3 } as never, "en")).toBe("120 patients · page 2 of 3");
  });

  it("weeks, weekly reports and transport", () => {
    expect(weekLabel(new Date(2026, 8, 27), "en")).toBe("27 Sep–3 Oct");
    const weeks = recentWeeks(4, new Date(2026, 9, 31));
    const en = localizeWeeks(weeks, "en");
    expect(en.map((w) => w.start)).toEqual(weeks.map((w) => w.start));
    expect(weekRangeLabel(en, { from: 0, to: 3 }, "en")).toMatch(/\(4 weeks\)$/);
    const [report] = localizeReports(
      [{ name: "a.xlsx", path: "p", weekStart: "2026-09-13", label: "13–19 Set", group: "Setembro 2026", size: 1, modified: "2026-09-20T00:00:00Z", url: null }],
      "en",
    );
    expect(report).toMatchObject({ label: "13–19 Sep", group: "September 2026" });
    expect(formatSize(1.25 * 1024 * 1024, "en")).toBe("1.3 MB");
    expect(unitLabel({ name: NATIONAL }, "en")).toBe("Mozambique");
    expect(unitLabel({ name: "Sem distrito", unknown: true }, "en")).toBe("No district");
    const sheet = toExcel({ name: NATIONAL, counts: [1, 0, 0, 0], noReceptionDate: 0 }, [], "province", "en");
    expect(sheet.header.slice(0, 4)).toEqual(["Province", "TAT class", "% <15 days", "Samples"]);
    expect(sheet.rows[0]?.[0]).toBe("Total (Mozambique)");
  });

  it("heatmap months", () => {
    expect(monthLabels([{ month: 9 }, { month: 9 }, { month: 9 }, { month: 10 }], "en")).toEqual(["Oct", "", "", "Nov"]);
  });
});
