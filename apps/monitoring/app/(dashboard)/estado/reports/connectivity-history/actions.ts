import type { DateRange } from "@repo/design_system/lib/report/dates";
import type { ExcelSheet } from "@repo/design_system/lib/report/export/excel";
import type { Locale } from "@repo/design_system/i18n/locale";
import { humanizeDuration } from "@/lib/monitoring/duration";
import { monitoringGet } from "@/lib/monitoring/api";
import type { HistoryRow } from "@/lib/monitoring/types";

export type StateFilter = "Todos" | "Pendentes" | "Completos";

const MAPUTO = new Intl.DateTimeFormat("pt-PT", {
  timeZone: "Africa/Maputo", day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit", hour12: false,
});

/** An ISO instant as Maputo local time, "dd/MM/yyyy HH:mm"; "—" when absent. */
export function formatMaputo(iso: string | null): string {
  if (!iso) return "—";
  const ms = Date.parse(iso);
  return Number.isNaN(ms) ? "—" : MAPUTO.format(ms).replace(",", "");
}

export const fetchData = (code: string, status: StateFilter, range: DateRange) =>
  monitoringGet<{ rows: HistoryRow[] }>("/api/history", { code, status, startDate: range.start, endDate: range.end }).then((r) => r.rows ?? []);

export const HEADER = ["ID", "Estado", "Ficou offline", "Ficou online", "Tempo offline", "Criado em", "Actualizado"];
const HEADER_EN = ["ID", "Status", "Went offline", "Came online", "Time offline", "Created", "Updated"];

/** The row's state for display ("Pendente" / "Pending"); the route's value is Portuguese. */
export function stateLabel(state: HistoryRow["state"], locale: Locale = "pt"): string {
  if (locale !== "en") return state;
  return state === "Pendente" ? "Pending" : "Completed";
}

/** The row's offline time in the locale; the route's label is Portuguese. */
export function durationLabel(row: Pick<HistoryRow, "offlineDurationMs" | "offlineDurationLabel">, locale: Locale = "pt"): string {
  return locale === "en" && row.offlineDurationMs != null ? humanizeDuration(row.offlineDurationMs, locale) : row.offlineDurationLabel;
}

export function toExcel(rows: HistoryRow[], locale: Locale = "pt"): ExcelSheet {
  return {
    header: locale === "en" ? HEADER_EN : HEADER,
    rows: rows.map((r) => [
      r.id, stateLabel(r.state, locale), formatMaputo(r.wentOffline), formatMaputo(r.wentOnline), durationLabel(r, locale), formatMaputo(r.createdAt), formatMaputo(r.updatedAt),
    ]),
  };
}
