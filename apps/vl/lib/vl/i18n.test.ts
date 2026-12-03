import { describe, expect, it } from "vitest";
import { formatPeriod, formatRange, monthHeader, monthLabelFor } from "./i18n";
import { cvSeries, genderSeries, tatDocsLegend, tatSeries } from "./series";
import { buildNavItems, pageLabel, PAGE_LABELS } from "./nav";
import { patientColumns, patientHeaders, patientToRow, PATIENT_HEADERS, type PatientRow } from "./patients";
import { bandLabel, SUPPRESSION_BANDS } from "./suppression";
import { parseAgeRange } from "./age";

describe("VL labels in English", () => {
  it("labels months and the month column", () => {
    expect(monthLabelFor(2026, 9)).toBe("Set/26");
    expect(monthLabelFor(2026, 9, "en")).toBe("Sep/26");
    expect(monthHeader()).toBe("Mês");
    expect(monthHeader("en")).toBe("Month");
  });
  it("formats ranges and periods", () => {
    const range = { start: "2026-01-01", end: "2026-03-31" };
    expect(formatRange(range, "en")).toBe("01 January 2026 to 31 March 2026");
    expect(formatRange(range)).toBe("01 de janeiro de 2026 à 31 de março de 2026");
    expect(formatPeriod(range, "en", new Date(2027, 0, 1))).toBe("01 January 2026 to 31 March 2026");
    expect(formatPeriod({ start: "2025-03-31", end: "2026-03-31" }, "en", new Date(2026, 2, 31))).toBe("Last 12 months");
  });
  it("names the series", () => {
    expect(cvSeries([], "en").map((s) => s.name)).toEqual(["VL > 1000", "VL < 1000"]);
    expect(genderSeries([], "en").map((s) => [s.name, s.group])).toEqual([
      ["Men (VL < 1000)", "Men"],
      ["Men (VL > 1000)", "Men"],
      ["Women (VL < 1000)", "Women"],
      ["Women (VL > 1000)", "Women"],
    ]);
    expect(tatSeries([], "en").map((s) => s.name)).toEqual([
      "Collection to Reception",
      "Reception to Registration",
      "Registration to Analysis",
      "Analysis to Validation",
    ]);
    expect(tatDocsLegend()[0]).toEqual({ label: "Colheita à Recepção", color: "#fb8c00", description: "Dias médios entre a colheita e a recepção." });
  });
  it("labels the navigation", () => {
    const clinic = buildNavItems("/", true, true, "en").find((i) => i.href === "/clinic");
    expect(clinic).toMatchObject({ label: "Province/District/HF", shortLabel: "Province" });
    expect(pageLabel("/transport", "en")).toBe("Transport");
    expect(pageLabel("/transport")).toBe(PAGE_LABELS["/transport"]);
    expect(pageLabel("/unknown", "en")).toBeUndefined();
  });
  it("labels patient columns and cells, keeping the badge", () => {
    expect(patientHeaders()).toEqual(PATIENT_HEADERS);
    expect(patientHeaders("en").slice(0, 3)).toEqual(["First name", "Surname", "NID"]);
    expect(patientColumns("en")).toBe(patientColumns("en"));
    const row = { request_id: "1", viral_load_result_category: "Suppressed", reason_for_test: "Routine" } as PatientRow;
    const cells = patientToRow(row, "en");
    expect(cells.slice(-2)).toEqual(["VL Suppressed", "Routine"]);
    const category = patientColumns("en").find((c) => c.key === "viral_load_result_category");
    expect(category?.badge?.("VL Suppressed")).toBe("good");
  });
  it("labels the suppression bands and age errors", () => {
    expect(SUPPRESSION_BANDS.map((b) => bandLabel(b, "en"))).toEqual(["Target (≥95%)", "Good (90–94%)", "Medium (80–89%)", "Low (<80%)", "No data"]);
    expect(parseAgeRange("50", "49", "en")).toBe("The start age cannot be greater than the end age.");
  });
});
