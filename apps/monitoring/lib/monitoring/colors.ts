import { tr, type Locale } from "@repo/design_system/i18n/locale";
import type { HostType } from "./types";

/** The only hex colours in the app: category series, status and "no data" on the maps. */
export const CATEGORY_COLORS: Record<HostType | "all", string> = {
  // Neither the status colours (online green, offline red) nor the Monitoria indigo.
  all: "#00B8D9", Disalab: "#8E33FF", Disapoc: "#F8A200", Disalink: "#D63384",
};

export const CATEGORY_LABELS: Record<HostType | "all", string> = {
  all: "Todos os sites", Disalab: "Disalab", Disapoc: "DisaPoC", Disalink: "DisaLink",
};

/** A category's display name; only "Todos os sites" changes in English. */
export function categoryLabel(type: HostType | "all", locale: Locale = "pt"): string {
  return type === "all" ? tr(locale, CATEGORY_LABELS.all, "All sites") : CATEGORY_LABELS[type];
}

/** Same values as the theme's --success and --destructive (charts need literal colours). */
export const ONLINE_COLOR = "#00B000";
export const OFFLINE_COLOR = "#EF5350";

/** Map areas without data, as EID's maps. */
export const NO_DATA_COLOR = "#C4CDD5";

/** Map shading for connectivity: the online green, as the donut and the daily heatmap. */
export const CONNECTIVITY_COLOR = ONLINE_COLOR;

/** Monitoria's primary (registry). */
export const MONITORING_PRIMARY = "#5B6CFF";
