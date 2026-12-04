import { describe, expect, it } from "vitest";
import type { DashboardInfo } from "@repo/design_system/dashboards";
import { buildCatalog, buildTools } from "./catalog";

const DASHBOARDS: DashboardInfo[] = [
  { id: "vl", name: "Carga Viral", portalTitle: "Portal de Carga Viral", en: { name: "Viral Load", portalTitle: "Viral Load Portal" }, url: "https://vl.example", primary: "#00B000", primaryForeground: "#fff", ready: true },
  { id: "tb", name: "Tuberculose", portalTitle: "Portal de TB", en: { name: "Tuberculosis", portalTitle: "TB Portal" }, url: "https://tb.example", primary: "#FF3030", primaryForeground: "#fff", ready: true },
  { id: "eid", name: "DPI", portalTitle: "Portal de DPI", en: { name: "Early Infant Diagnosis", portalTitle: "EID Portal" }, url: "https://eid.example", primary: "#fda92d", primaryForeground: "#1C252E", ready: false },
  { id: "monitoring", name: "Monitoria", portalTitle: "Monitoria de Conectividade", en: { name: "Monitoring", portalTitle: "Connectivity Monitoring" }, url: "https://monitoria.example", primary: "#5B6CFF", primaryForeground: "#fff", ready: false },
  { id: "admin", name: "Administração", portalTitle: "Administração", en: { name: "Administration", portalTitle: "Administration" }, url: "https://admin.example", primary: "#00d0f0", primaryForeground: "#1C252E", ready: true },
];

describe("buildCatalog", () => {
  it("lists the registry dashboards in order, then the planned ones", () => {
    expect(buildCatalog(DASHBOARDS).map((e) => e.id)).toEqual(["vl", "tb", "eid", "ad"]);
  });

  it("never lists the monitoring or admin apps among the portals", () => {
    const ids = buildCatalog(DASHBOARDS).map((e) => e.id as string);
    expect(ids).not.toContain("admin");
    expect(ids).not.toContain("monitoring");
  });

  it("takes name, title, link and colour from the registry", () => {
    const vl = buildCatalog(DASHBOARDS)[0]!;
    expect(vl).toMatchObject({ name: "Carga Viral", portalTitle: "Portal de Carga Viral", href: "https://vl.example", color: "#00B000", available: true });
  });

  it("offers no link for a dashboard that is not ready", () => {
    const eid = buildCatalog(DASHBOARDS).find((e) => e.id === "eid")!;
    expect(eid.available).toBe(false);
    expect(eid.href).toBeUndefined();
  });

  it("lists Doenças Avançadas as planned, without a link", () => {
    const ad = buildCatalog(DASHBOARDS).find((e) => e.id === "ad")!;
    expect(ad).toMatchObject({ available: false, tests: ["CD4", "CrAg", "TB-LAM"] });
    expect(ad.href).toBeUndefined();
  });

  it("gives every entry a programme, a description and its tests", () => {
    for (const e of buildCatalog(DASHBOARDS)) {
      expect(e.programme).toBeTruthy();
      expect(e.description.length).toBeGreaterThan(20);
      expect(e.tests.length).toBeGreaterThan(0);
    }
  });
});

describe("buildTools", () => {
  it("lists connectivity, EPTS interoperability and administration, in that order", () => {
    expect(buildTools(DASHBOARDS).map((t) => t.id)).toEqual(["monitoring", "epts", "admin"]);
  });

  it("links every tool, taking registry URLs even when the registry marks it not ready", () => {
    const tools = buildTools(DASHBOARDS);
    expect(tools.map((t) => t.href)).toEqual(["https://monitoria.example", "https://dashboards.openldr.org.mz", "https://admin.example"]);
    expect(tools[0]).toMatchObject({ name: "Monitoria da Conectividade", color: "#5B6CFF" });
  });
});

describe("English", () => {
  it("builds the catalog in English, keeping test names that are proper nouns", () => {
    const catalog = buildCatalog(DASHBOARDS, "en");
    expect(catalog[0]).toMatchObject({ name: "Viral Load", portalTitle: "Viral Load Portal", tests: ["Viral load"] });
    expect(catalog[1]).toMatchObject({ programme: "Tuberculosis", tests: ["Xpert MTB/RIF Ultra", "Xpert MTB/XDR"] });
    expect(catalog.find((e) => e.id === "ad")).toMatchObject({ name: "Advanced Disease", tests: ["CD4", "CrAg", "TB-LAM"] });
  });

  it("builds the tools in English", () => {
    expect(buildTools(DASHBOARDS, "en").map((t) => t.name)).toEqual([
      "Connectivity Monitoring",
      "EPTS Interoperability Monitoring",
      "Administration",
    ]);
  });
});
