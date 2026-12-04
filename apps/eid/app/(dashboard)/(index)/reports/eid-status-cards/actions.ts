import { eidGetList } from "@/lib/eid/api";
import type { IndicatorsByMonth } from "@/lib/eid/types";
import { intervalParam, monthLabel, type DateRange } from "@repo/design_system/lib/report/dates";
import { completeMonths, num, pct, sum, type MonthPair } from "@repo/design_system/lib/report/format";
import { kpiDocs, kpiFigures, kpiSheet, type KpiFigure } from "@repo/design_system/lib/report/kpi-detail";
import type { ExcelSheet } from "@repo/design_system/lib/report/export/excel";
import { ENDPOINT } from "./constants";
import { tr, type Locale } from "@repo/design_system/i18n/locale";
import { DOCS, DOCS_EN, type TileId } from "./docs";

export type Tile = { id: TileId; key: "registered" | "tested" | "rejected"; title: string; value: number; percent: string; labels: string[]; data: number[]; trend: MonthPair | null };

// No lab_type: the default request hits the API cache seeds.
export const fetchData = (range: DateRange, token: string | null) =>
  eidGetList<IndicatorsByMonth>(ENDPOINT, { interval_dates: intervalParam(range) }, token);

const TILES: { id: TileId; title: string; en: string; key: "registered" | "tested" | "rejected" }[] = [
  { id: "total", title: "Total de Amostras", en: "Total Samples", key: "registered" },
  { id: "registered", title: "Amostras Registadas", en: "Registered Samples", key: "registered" },
  { id: "tested", title: "Amostras Testadas", en: "Tested Samples", key: "tested" },
  { id: "rejected", title: "Amostras Rejeitadas", en: "Rejected Samples", key: "rejected" },
];

/** Ruling E1: sums over the months; the percent is the share of registered (whole numbers, as the legacy). */
export function toTiles(rows: IndicatorsByMonth[], today = new Date(), locale: Locale = "pt"): Tile[] {
  const registered = sum(rows.map((r) => r.registered));
  const labels = rows.map((r) => monthLabel(r.year, r.month, locale));
  return TILES.map(({ id, title: pt, en, key }) => {
    const title = tr(locale, pt, en);
    const data = rows.map((r) => num(r[key]));
    const value = sum(data);
    return {
      id,
      key,
      title,
      value,
      percent: `${key === "registered" ? (registered > 0 ? 100 : 0) : pct(value, registered)}%`,
      labels,
      data,
      trend: completeMonths(rows, data, today),
    };
  });
}

const SHARE = { pt: "% das registadas", en: "% of registered" };

/** The drawer's figures, Excel sheet and docs for one tile, from the rows the tiles already have. */
export function tileDetail(
  tile: Tile,
  rows: IndicatorsByMonth[],
  /** The tile's number format. */
  format: (v: number) => string,
  start: string,
  today = new Date(),
  locale: Locale = "pt",
): { figures: KpiFigure[]; sheet: ExcelSheet; docs: string[] } {
  const base = rows.map((r) => num(r.registered));
  // Tested and rejected read as a share of registered, as the tile's subtitle.
  const shared = tile.key !== "registered";
  const share = tr(locale, SHARE);
  const figures = kpiFigures(
    { kind: "count", months: rows, data: tile.data, value: tile.value, trend: tile.trend, format, start, share: shared ? { label: share, base } : undefined },
    today,
    locale,
  );
  const extra = shared ? [{ header: share, values: tile.data.map((v, i) => pct(v, base[i])) }] : [];
  return {
    figures,
    sheet: kpiSheet(tile.title, tile.labels, tile.data, extra, locale),
    docs: kpiDocs("count", [...(locale === "en" ? DOCS_EN : DOCS)[tile.id]], locale),
  };
}
