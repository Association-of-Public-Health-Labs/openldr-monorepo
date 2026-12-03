import type { Localized } from "@repo/design_system/i18n/locale";
import type { StateFilter } from "./actions";

export const CARD_ID = "monitoring-connectivity-history";
export const TITLE: Localized = { pt: "Histórico de conectividade", en: "Connectivity history" };
/** The values are the history route's filter; only the labels are translated. */
export const STATE_TABS: { value: StateFilter; label: Localized }[] = [
  { value: "Todos", label: { pt: "Todos", en: "All" } },
  { value: "Pendentes", label: { pt: "Pendentes", en: "Pending" } },
  { value: "Completos", label: { pt: "Completos", en: "Completed" } },
];
