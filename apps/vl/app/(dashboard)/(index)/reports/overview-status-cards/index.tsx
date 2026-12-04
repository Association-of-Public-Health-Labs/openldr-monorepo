"use client";

import { useMemo, useState } from "react";
import { Clock, FlaskConical, ShieldCheck, XCircle } from "lucide-react";
import { KpiCard, KpiCardSkeleton } from "@repo/design_system/app/organisms/cards/KpiCard";
import { KpiBars } from "@repo/design_system/app/atoms/charts/apex/KpiBars";
import { KpiDetailDrawer } from "@repo/design_system/app/organisms/cards/KpiDetailDrawer";
import { formatNumber } from "@repo/design_system/lib/format-number";
import { CardMessage } from "@repo/design_system/app/organisms/report/card-message";
import { useReport } from "@repo/design_system/hooks/report/use-report";
import { lastYear } from "@repo/design_system/lib/report/dates";
import { useI18n } from "@repo/design_system/i18n/store";
import type { Localized } from "@repo/design_system/i18n/locale";
import { formatRange } from "@/lib/vl/i18n";
import { CARD_ID } from "./constants";
import { trendOf, type TrendKind } from "@repo/design_system/lib/report/format";
import { fetchOverview, rateFloor, summarize, tileDetail, type Tile, type TileKey } from "./actions";

const PERIOD: Localized = { pt: "Últimos 12 meses", en: "Last 12 months" };

type Tiles = {
  key: TileKey;
  title: Localized;
  icon: React.ReactNode;
  color: string;
  trend: TrendKind;
  lowerIsBetter?: boolean;
  format: (v: number) => string;
}[];

const tiles = (days: string): Tiles => [
  { key: "samples", title: { pt: "Número de amostras", en: "Number of samples" }, icon: <FlaskConical />, color: "#00B000", trend: "percent", format: formatNumber },
  { key: "suppression", title: { pt: "Supressão viral", en: "Viral suppression" }, icon: <ShieldCheck />, color: "#00B8D9", trend: "points", format: (v) => `${v}%` },
  { key: "tat", title: { pt: "Tempo de resposta", en: "Turnaround time" }, icon: <Clock />, color: "#8E33FF", trend: "days", format: (v) => `${v} ${days}` },
  { key: "rejected", title: { pt: "Amostras rejeitadas", en: "Rejected samples" }, icon: <XCircle />, color: "#FF5630", trend: "percent", lowerIsBetter: true, format: formatNumber },
];

// One tile per row on phones, two from 640px of content, four from 1100px, 24px apart.
const ROW = "grid grid-cols-1 gap-6 @[640px]:grid-cols-2 @[1100px]:grid-cols-4";

export default function OverviewStatusCards() {
  const [range] = useState(lastYear);
  const { locale, t: tr } = useI18n();
  const TILES = useMemo(() => tiles(tr("dias", "days")), [tr]);
  // The tile whose drawer is open; `shown` stays set while the drawer slides out.
  const [open, setOpen] = useState(false);
  const [shown, setShown] = useState<TileKey>("samples");
  const { data, loading, error, retry } = useReport((token) => fetchOverview(range, token), []);

  if (error) return <CardMessage tone="error" message={error} onRetry={retry} />;

  if (loading || !data) {
    return (
      <div className={ROW}>
        {TILES.map((t) => (
          <KpiCardSkeleton key={t.key} />
        ))}
      </div>
    );
  }

  const summary = summarize(data, undefined, locale);
  const active = TILES.find((t) => t.key === shown) ?? TILES[0];
  const activeTile = summary[active.key];
  const detail = tileDetail(active.key, data, activeTile, active.format, range.start, undefined, locale);
  return (
    <div id={CARD_ID} className={ROW}>
      {TILES.map((t) => {
        const tile: Tile = summary[t.key];
        return (
          <KpiCard
            key={t.key}
            title={tr(t.title)}
            icon={t.icon}
            color={t.color}
            value={t.format(tile.value)}
            trend={trendOf(tile.trend, t.trend, { lowerIsBetter: t.lowerIsBetter, locale })}
            subtitle={tr(PERIOD)}
            onExpand={() => {
              setShown(t.key);
              setOpen(true);
            }}
            className="min-w-0"
          >
            <KpiBars
              id={`${CARD_ID}-${t.key}-chart`}
              labels={tile.labels}
              data={tile.data}
              color={t.color}
              format={t.format}
              // The month the trend speaks of, not the current one (still filling up).
              highlight={tile.trend?.index}
              min={t.key === "suppression" ? rateFloor(tile.data) : undefined}
            />
          </KpiCard>
        );
      })}
      <KpiDetailDrawer
        id={`${CARD_ID}-detail`}
        open={open}
        onOpenChange={setOpen}
        title={tr(active.title)}
        icon={active.icon}
        color={active.color}
        period={tr(PERIOD)}
        exportSubtitle={formatRange(range, locale)}
        value={active.format(activeTile.value)}
        trend={trendOf(activeTile.trend, active.trend, { lowerIsBetter: active.lowerIsBetter, locale })}
        figures={detail.figures}
        bars={{
          labels: activeTile.labels,
          data: activeTile.data,
          format: active.format,
          highlight: activeTile.trend?.index,
          min: active.key === "suppression" ? rateFloor(activeTile.data) : undefined,
        }}
        docs={detail.docs}
        sheet={() => detail.sheet}
      />
    </div>
  );
}
