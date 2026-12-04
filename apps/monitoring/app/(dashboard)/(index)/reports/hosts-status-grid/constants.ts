import type { Localized } from "@repo/design_system/i18n/locale";
import type { Tab } from "./actions";

export const CARD_ID = "monitoring-hosts-status-grid";
export const TITLE: Localized = { pt: "Estado dos sites", en: "Site status" };
export const PAGE_SIZE = 20;
export const DEFAULT_TAB: Tab = "Disalab";
export const TABS: { value: Tab; label: Localized }[] = [
  { value: "Disalab", label: { pt: "Disalab", en: "Disalab" } },
  { value: "Disapoc", label: { pt: "DisaPoC", en: "DisaPoC" } },
  { value: "Disalink", label: { pt: "DisaLink", en: "DisaLink" } },
  { value: "all", label: { pt: "Todos", en: "All" } },
];

/** How often the open table reloads statuses from DisaStatus. */
export const REFRESH_MS = 60_000;
