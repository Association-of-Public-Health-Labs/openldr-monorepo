import { describe, expect, it } from "vitest";
import { genderSeries, labTypeTabs, rejectionSeries, tatSeries } from "./series";
import { rejectionLegend, tatSegmentLegend } from "./legends";
import { genderTitle } from "./gender-tabs";
import { segmentTitle, titleFor } from "./tat-segment";
import { buildNavItems, pageLabel } from "./nav";
import { formatLabType, patientColumns, PATIENT_COLUMNS } from "./patients";
import { registeredExcel, testedMonthExcel } from "./facility-cards";
import { levelLabel, toTestedChart, toTatExcel } from "./lab-cards";
import { rejectedMonthExcel } from "./stacked-cards";

const tat = { collection_hub_reception: 1, hub_reception_hub_registration: 2, hub_registration_lab_reception: 3, lab_reception_lab_registration: 4, lab_registration_analysis: 5, analysis_validation: 6 };

describe("EID labels in English", () => {
  it("series names", () => {
    expect(tatSeries([tat], "en")[0].name).toBe("HF Collection to Hub Reception");
    expect(tatSeries([tat])[0].name).toBe("Colheita na US a Recepção no Hub");
    expect(rejectionSeries([{} as never], "en")[8].name).toBe("Other Reasons");
    expect(genderSeries([{} as never], "en").map((s) => [s.name, s.group])[0]).toEqual(["Male Positive", "Male"]);
    expect(labTypeTabs("en").map((t) => t.label)).toEqual(["Conventional", "PoC"]);
  });
  it("legends follow the series labels", () => {
    expect(tatSegmentLegend("en")[5]).toMatchObject({ label: "Analysis to Validation", description: "Days from analysis to validation." });
    expect(rejectionLegend("default", "lab", "en")[0].description).toBe("Codes REPIT and SPUN2.");
  });
  it("titles", () => {
    expect(genderTitle("X", "all", "en")).toBe("X - All");
    expect(segmentTitle("X", 4, "en")).toBe("X - Registration to Analysis");
    expect(titleFor(0, "en")).toBe("TAT - HF Collection to Hub Reception");
  });
  it("nav and page titles", () => {
    expect(pageLabel("/clinic", "en")).toBe("Province/District/HF");
    expect(pageLabel("/clinic")).toBe("Província/Distrito/US");
    expect(pageLabel("/nowhere", "en")).toBeUndefined();
    expect(buildNavItems("/", true, true).map((i) => i.labelEn)).toEqual(["Summary", "Laboratory", "Province/District/HF", "Patients", "Transport"]);
  });
  it("patient columns", () => {
    expect(patientColumns()).toBe(PATIENT_COLUMNS);
    expect(patientColumns("en").map((c) => c.key)).toEqual(PATIENT_COLUMNS.map((c) => c.key));
    expect(patientColumns("en")[0].label).toBe("Request no.");
    expect(formatLabType("conventional", "en")).toBe("Conventional");
    expect(formatLabType("x", "en")).toBe("—");
  });
  it("Excel sheets", () => {
    const fac = [{ requesting_facility: "Gaza", total: 1, conventional: 1, poc: 0, positive: 1, negative: 0 }];
    expect(registeredExcel(fac, "Province", "en").rows.map((r) => r[0])).toEqual(["Conventional", "PoC"]);
    const month = [{ year: 2026, month: 2, month_name: "February", total: 1, conventional: 1, poc: 0, positive: 1, negative: 0 }];
    const sheet = testedMonthExcel(month, "en");
    expect(sheet.header).toEqual(["Month", "Feb/26"]);
    expect(sheet.rows.slice(2).map((r) => r[0])).toEqual(["Positive", "Negative"]);
    expect(rejectedMonthExcel([], "en").header[0]).toBe("Rejection reason");
    expect(levelLabel("health_facility", "en")).toBe("Health Facility");
    expect(toTestedChart([{ testing_facility: "INS", total: 3, positive: 1, negative: 2 }], "en").series.map((s) => s.name)).toEqual(["Positive", "Negative"]);
    expect(toTatExcel([{ testing_facility: "INS", province: "Gaza", ...tat } as never], "lab", "en").header.slice(0, 3)).toEqual(["Laboratory", "Province", "HF Collection to Hub Reception"]);
  });
});
