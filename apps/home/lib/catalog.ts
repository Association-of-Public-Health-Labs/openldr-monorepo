import { dashboardName, dashboardPortalTitle, type DashboardId, type DashboardInfo } from "@repo/design_system/dashboards";
import { tr, type Locale, type Localized } from "@repo/design_system/i18n/locale";

/** Main portals: every registry entry except the monitoring and admin apps, which are listed as tools. */
export type PortalId = Exclude<DashboardId, ToolRegistryId>;

/** Registry dashboards the home page lists as complementary tools, below the portals. */
type ToolRegistryId = Extract<DashboardId, "monitoring" | "admin">;

export type ToolId = ToolRegistryId | "epts";

export type CatalogId = PortalId | "ad";

export interface CatalogEntry {
  id: CatalogId;
  name: string;
  portalTitle: string;
  programme: string;
  description: string;
  tests: string[];
  color: string;
  available: boolean;
  /** Only for an available dashboard. */
  href?: string;
}

/** Copy in both languages, resolved by the builders below. */
interface PortalCopy {
  programme: Localized;
  description: Localized;
  tests: Localized[];
}

const same = (text: string): Localized => ({ pt: text, en: text });

/** What the home page says about each dashboard; name, link, colour and status come from the registry. */
const COPY: Record<PortalId, PortalCopy> = {
  vl: {
    programme: same("HIV"),
    description: {
      pt: "Supressão viral, amostras registadas e testadas, rejeições e tempo de resposta da carga viral, por laboratório e unidade sanitária.",
      en: "Viral suppression, registered and tested samples, rejections and viral load turnaround time, by laboratory and health facility.",
    },
    tests: [{ pt: "Carga viral", en: "Viral load" }],
  },
  tb: {
    programme: { pt: "Tuberculose", en: "Tuberculosis" },
    description: {
      pt: "Resultados do GeneXpert: amostras registadas, positividade, resistência à rifampicina e tempo de resposta, do laboratório ao paciente.",
      en: "GeneXpert results: registered samples, positivity, rifampicin resistance and turnaround time, from the laboratory to the patient.",
    },
    tests: [same("Xpert MTB/RIF Ultra"), same("Xpert MTB/XDR")],
  },
  eid: {
    programme: same("HIV"),
    description: {
      pt: "Diagnóstico precoce infantil do HIV: amostras de PCR, positividade, transporte de amostras e resultados por unidade sanitária.",
      en: "Early infant diagnosis of HIV: PCR samples, positivity, sample transport and results by health facility.",
    },
    tests: [{ pt: "PCR de DPI", en: "EID PCR" }],
  },
};

/** Planned dashboards, not yet in the registry. */
interface PlannedEntry extends PortalCopy, Pick<CatalogEntry, "id" | "color" | "available"> {
  name: Localized;
  portalTitle: Localized;
}

const PLANNED: PlannedEntry[] = [
  {
    id: "ad",
    name: { pt: "Doenças Avançadas", en: "Advanced Disease" },
    portalTitle: { pt: "Portal de Doença Avançada por HIV", en: "Advanced HIV Disease Portal" },
    programme: same("HIV"),
    description: {
      pt: "CD4, CrAg e TB-LAM para o seguimento da doença avançada por HIV, num só portal.",
      en: "CD4, CrAg and TB-LAM for the follow-up of advanced HIV disease, in a single portal.",
    },
    tests: [same("CD4"), same("CrAg"), same("TB-LAM")],
    color: "#7A4DFF",
    available: false,
  },
];

function resolveCopy(copy: PortalCopy, locale: Locale): Pick<CatalogEntry, "programme" | "description" | "tests"> {
  return {
    programme: tr(locale, copy.programme),
    description: tr(locale, copy.description),
    tests: copy.tests.map((test) => tr(locale, test)),
  };
}

export function buildCatalog(dashboards: DashboardInfo[], locale: Locale = "pt"): CatalogEntry[] {
  const live = dashboards
    .filter((d): d is DashboardInfo & { id: PortalId } => !isToolId(d.id))
    .map<CatalogEntry>((d) => ({
      id: d.id,
      name: dashboardName(d, locale),
      portalTitle: dashboardPortalTitle(d, locale),
      ...resolveCopy(COPY[d.id], locale),
      color: d.primary,
      available: d.ready,
      href: d.ready ? d.url : undefined,
    }));
  const planned = PLANNED.map<CatalogEntry>((p) => ({
    id: p.id,
    name: tr(locale, p.name),
    portalTitle: tr(locale, p.portalTitle),
    ...resolveCopy(p, locale),
    color: p.color,
    available: p.available,
  }));
  return [...live, ...planned];
}

export interface ToolEntry {
  id: ToolId;
  name: string;
  description: string;
  color: string;
  href: string;
}

const TOOL_IDS: readonly ToolRegistryId[] = ["monitoring", "admin"];

function isToolId(id: DashboardId): id is ToolRegistryId {
  return (TOOL_IDS as readonly DashboardId[]).includes(id);
}

const EPTS_URL = "https://dashboards.openldr.org.mz";

/** What the home page says about each tool; link and colour of the registry ones come from the registry. */
const TOOL_COPY: Record<ToolId, { name: Localized; description: Localized }> = {
  monitoring: {
    name: { pt: "Monitoria da Conectividade", en: "Connectivity Monitoring" },
    description: {
      pt: "Laboratórios, pontos de PoC e DisaLink online e offline, e o tempo fora de linha de cada site.",
      en: "Laboratories, PoC sites and DisaLink online and offline, and how long each site has been offline.",
    },
  },
  epts: {
    name: { pt: "Monitoria da Interoperabilidade com EPTS", en: "EPTS Interoperability Monitoring" },
    description: {
      pt: "Troca de resultados entre o OpenLDR e o EPTS, o Sistema Electrónico de Seguimento de Pacientes.",
      en: "Exchange of results between OpenLDR and EPTS, the Electronic Patient Tracking System.",
    },
  },
  admin: {
    name: { pt: "Administração", en: "Administration" },
    description: {
      pt: "Utilizadores, perfis e acessos aos portais OpenLDR.",
      en: "Users, roles and access to the OpenLDR portals.",
    },
  },
};

function toolCopy(id: ToolId, locale: Locale): Pick<ToolEntry, "name" | "description"> {
  return { name: tr(locale, TOOL_COPY[id].name), description: tr(locale, TOOL_COPY[id].description) };
}

/**
 * Complementary dashboards, in display order. They are always linked: each has its own sign-in,
 * and the registry's `ready` flag only governs the in-portal switcher.
 */
export function buildTools(dashboards: DashboardInfo[], locale: Locale = "pt"): ToolEntry[] {
  const fromRegistry = (id: ToolRegistryId): ToolEntry => {
    const d = dashboards.find((x) => x.id === id);
    if (!d) throw new Error(`Dashboard ${id} missing from the registry`);
    return { id, ...toolCopy(id, locale), color: d.primary, href: d.url };
  };
  return [
    fromRegistry("monitoring"),
    { id: "epts", ...toolCopy("epts", locale), color: "#E0479E", href: EPTS_URL },
    fromRegistry("admin"),
  ];
}
