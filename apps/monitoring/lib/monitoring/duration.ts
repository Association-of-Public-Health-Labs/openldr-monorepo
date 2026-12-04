import type { Locale } from "@repo/design_system/i18n/locale";

export function offlineDurationMs(start: string, end: string | null, now: Date = new Date()): number {
  const startMs = new Date(start).getTime();
  const endMs = end ? new Date(end).getTime() : now.getTime();
  return Math.max(0, endMs - startMs);
}

/** "3 horas" / "3 hours": minutes under an hour, hours under a day, then days. */
export function humanizeDuration(ms: number, locale: Locale = "pt"): string {
  const en = locale === "en";
  const totalMinutes = ms / 60_000;
  if (totalMinutes < 60) {
    const m = Math.max(0, Math.round(totalMinutes));
    return `${m} ${en ? (m === 1 ? "minute" : "minutes") : m === 1 ? "minuto" : "minutos"}`;
  }
  const totalHours = ms / 3_600_000;
  if (totalHours < 24) {
    const h = Math.round(totalHours);
    return `${h} ${en ? (h === 1 ? "hour" : "hours") : h === 1 ? "hora" : "horas"}`;
  }
  const d = Math.round(ms / 86_400_000);
  return `${d} ${en ? (d === 1 ? "day" : "days") : d === 1 ? "dia" : "dias"}`;
}
