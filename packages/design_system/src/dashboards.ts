import type { Locale } from "./i18n/locale";

export type DashboardId = "vl" | "tb" | "eid" | "monitoring" | "admin";

export interface DashboardInfo {
  id: DashboardId;
  name: string;
  portalTitle: string;
  url: string;
  primary: string;
  primaryForeground: string;
  /** false: listed but not offered in production builds (switcher and account drawer show it as "Em breve"). */
  ready: boolean;
  /** The name and portal title in English (the fields above are Portuguese, the default). */
  en: { name: string; portalTitle: string };
  /** The portal title is feminine ("Monitoria…", "Administração"): "Entrar na …" rather than "Entrar no …". */
  feminine?: boolean;
}

export type UrlOverrides = Partial<Record<DashboardId, string | undefined>>;

export const DASHBOARDS: readonly DashboardInfo[] = [
  {
    id: "vl",
    name: "Carga Viral",
    portalTitle: "Portal de Carga Viral",
    en: { name: "Viral Load", portalTitle: "Viral Load Portal" },
    url: "https://vl.openldr.org.mz",
    primary: "#00B000",
    primaryForeground: "#FFFFFF",
    ready: true,
  },
  {
    id: "tb",
    name: "Tuberculose",
    portalTitle: "Portal de Testagem Laboratorial de TB",
    en: { name: "Tuberculosis", portalTitle: "TB Laboratory Testing Portal" },
    url: "https://tb.openldr.org.mz",
    primary: "#FF3030",
    primaryForeground: "#FFFFFF",
    ready: true,
  },
  {
    id: "eid",
    name: "Diagnóstico Precoce Infantil",
    portalTitle: "Portal de DPI",
    en: { name: "Early Infant Diagnosis", portalTitle: "EID Portal" },
    url: "https://eid.openldr.org.mz",
    primary: "#fda92d",
    // Dark text: white on #fda92d is 1.9:1, #1C252E is 8.1:1 (AA).
    primaryForeground: "#1C252E",
    ready: true,
  },
  {
    id: "monitoring",
    name: "Monitoria",
    portalTitle: "Monitoria de Conectividade",
    en: { name: "Monitoring", portalTitle: "Connectivity Monitoring" },
    url: "https://monitoria.openldr.org.mz",
    // Distinct from the other primaries and from the online (green) / offline (red) status colours.
    primary: "#5B6CFF",
    primaryForeground: "#FFFFFF",
    ready: true,
    feminine: true,
  },
  {
    id: "admin",
    name: "Administração",
    portalTitle: "Administração",
    en: { name: "Administration", portalTitle: "Administration" },
    url: "https://admin.openldr.org.mz",
    primary: "#00d0f0",
    primaryForeground: "#1C252E",
    ready: false,
    feminine: true,
  },
];

// Literal process.env reads so Next.js inlines them at build time.
const ENV_OVERRIDES: UrlOverrides = {
  vl: process.env.NEXT_PUBLIC_DASHBOARD_URL_VL,
  tb: process.env.NEXT_PUBLIC_DASHBOARD_URL_TB,
  eid: process.env.NEXT_PUBLIC_DASHBOARD_URL_EID,
  monitoring: process.env.NEXT_PUBLIC_DASHBOARD_URL_MONITORING,
  admin: process.env.NEXT_PUBLIC_DASHBOARD_URL_ADMIN,
};

export function resolveUrl(defaultUrl: string, override?: string): string {
  if (!override) return defaultUrl;
  try {
    const parsed = new URL(override);
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      return override.replace(/\/+$/, "");
    }
  } catch {
    // fall through to the warning
  }
  console.warn(`Ignoring invalid dashboard URL override "${override}"; using ${defaultUrl}`);
  return defaultUrl;
}

export function getDashboards(overrides: UrlOverrides = ENV_OVERRIDES): DashboardInfo[] {
  return DASHBOARDS.map((d) => ({ ...d, url: resolveUrl(d.url, overrides[d.id]) }));
}

export function getDashboard(id: DashboardId, overrides: UrlOverrides = ENV_OVERRIDES): DashboardInfo {
  const found = getDashboards(overrides).find((d) => d.id === id);
  if (!found) throw new Error(`Unknown dashboard: ${id}`);
  return found;
}

/** The dashboard's name in a locale. */
export function dashboardName(d: Pick<DashboardInfo, "name" | "en">, locale: Locale): string {
  return locale === "en" ? d.en.name : d.name;
}

/** The dashboard's portal title in a locale. */
export function dashboardPortalTitle(d: Pick<DashboardInfo, "portalTitle" | "en">, locale: Locale): string {
  return locale === "en" ? d.en.portalTitle : d.portalTitle;
}
