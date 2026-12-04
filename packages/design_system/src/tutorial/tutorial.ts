import type { DashboardId } from "../dashboards";
import type { Locale } from "../i18n/locale";

/** unsafeMetadata key: `{ [dashboard]: version }` of the tutorial videos the user has already been shown. */
export const TUTORIALS_KEY = "tutorials";

/** A dashboard's tutorial video, one file per language, served from the app's `public/tutorial`. */
export interface Tutorial {
  dashboard: DashboardId;
  /** Bump when the video is replaced, to show the new one once to everyone. */
  version: number;
  /** Length shown in the dialog, e.g. "6 min". */
  duration: string;
}

export function tutorialSrc(t: Pick<Tutorial, "dashboard" | "version">, locale: Locale): string {
  return `/tutorial/${t.dashboard}-${locale}.mp4?v=${t.version}`;
}

export function tutorialPoster(t: Pick<Tutorial, "dashboard" | "version">, locale: Locale): string {
  return `/tutorial/${t.dashboard}-${locale}.jpg?v=${t.version}`;
}

function record(unsafeMetadata: unknown): Record<string, unknown> {
  return unsafeMetadata && typeof unsafeMetadata === "object" ? (unsafeMetadata as Record<string, unknown>) : {};
}

/** Whether the user has been shown this version (or a later one) of the dashboard's tutorial. */
export function tutorialSeen(unsafeMetadata: unknown, t: Pick<Tutorial, "dashboard" | "version">): boolean {
  const seen = record(record(unsafeMetadata)[TUTORIALS_KEY])[t.dashboard];
  return typeof seen === "number" && seen >= t.version;
}

/** The new unsafeMetadata with this tutorial marked as shown; other keys (language, other dashboards) kept. */
export function withTutorialSeen(unsafeMetadata: unknown, t: Pick<Tutorial, "dashboard" | "version">): Record<string, unknown> {
  const base = record(unsafeMetadata);
  return { ...base, [TUTORIALS_KEY]: { ...record(base[TUTORIALS_KEY]), [t.dashboard]: t.version } };
}
