"use client";

import { useMemo, type ReactNode } from "react";
import { Info, MapPin } from "lucide-react";
import { StatusBadge } from "../../../atoms/badges/StatusBadge";
import { DistributionBar } from "../../../atoms/progress/DistributionBar";
import { TargetProgress } from "../../../atoms/progress/TargetProgress";
import { WeeklyTrend } from "../../../molecules/charts/WeeklyTrend";
import { OVERLINE } from "../../../molecules/metrics/SummaryStrip";
import { SortableTable, type SortableColumn } from "../../../molecules/tables/SortableTable";
import { formatNumber } from "../../../../lib/format-number";
import type { Week, WeekRange } from "../../../../lib/weeks";
import { cn } from "../../../../lib/utils";
import { ReportCard } from "../report-card";
import { nationalLabel, unitLabel, type TatUnit, type TransportData } from "../../../../lib/report/transport/data";
import { classify, classMeta, severity, TARGET, TARGET_DAYS, tatLabel, totalOf, withinTarget } from "../../../../lib/report/tat";
import { childLabel, formatShare, toExcel, toSegments } from "./actions";
import { useLocale, useT } from "../../../../i18n/store";
import { PROVINCE_LABELS } from "../../../../lib/report/districts";
import type { TransportIds, TransportLabels } from "./labels";

function Section({ title, aside, children }: { title: string; aside?: ReactNode; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-3 border-t border-dashed border-[rgba(145,158,171,0.2)] pt-4 first:border-t-0 first:pt-0">
      <div className="flex items-baseline justify-between gap-2">
        <h4 className={OVERLINE}>{title}</h4>
        {aside && <span className="text-[11px] text-[#919EAB]">{aside}</span>}
      </div>
      {children}
    </section>
  );
}

// Share within target, coloured against it: green on target, red when under half.
function ShareCell({ share }: { share: number | null }) {
  return (
    <span
      className={cn(
        "font-semibold",
        share === null && "text-[#919EAB]",
        share !== null && share >= TARGET && "text-[#118D57] dark:text-[#77ED8B]",
        share !== null && share < 0.5 && "text-[#B71D18] dark:text-[#FFAC82]",
      )}
    >
      {formatShare(share)}
    </span>
  );
}

function Empty({ labels: LABELS }: { labels: TransportLabels }) {
  return (
    <div className="flex min-h-[420px] flex-col items-center justify-center gap-3 px-6 text-center">
      <span aria-hidden className="flex size-12 items-center justify-center rounded-full bg-[color-mix(in_srgb,var(--primary)_12%,transparent)] text-[var(--primary)]">
        <MapPin className="size-5" />
      </span>
      <p className="text-base font-bold text-[#1C252E] dark:text-white">{LABELS.SELECT_TITLE}</p>
      <p className="max-w-[260px] text-sm text-[#637381] dark:text-[#919EAB]">{LABELS.SELECT_TEXT}</p>
    </div>
  );
}

export type TransportDetailProps = {
  labels: TransportLabels;
  ids: TransportIds;
  docs: ReactNode;
  /**
   * The weekly trend's line: the app's primary as a hex value (Apex derives its gradient from the
   * colour, so not a CSS variable). VL: #00B000, its --primary.
   */
  trendColor: string;
  view: TransportData | null;
  loading: boolean;
  error: string | null;
  onRetry: () => void;
  province: string | null;
  district: string | null;
  weeks: Week[];
  range: WeekRange;
  period: string;
};

/** The open province or district: its class, share within target, distribution, weekly trend and areas. */
export function TransportDetail({ labels, ids, docs, trendColor, view, loading, error, onRetry, province, district, weeks, range, period }: TransportDetailProps) {
  const t = useT();
  const locale = useLocale();
  const national = nationalLabel(locale);
  const provinceLabel = province ? PROVINCE_LABELS[province] ?? province : "";
  const title = district ?? (provinceLabel || t("Detalhe", "Detail"));
  const path = district ? `${provinceLabel} · ${national}` : province ? national : "";

  const level = view?.childLevel ?? "district";
  const columns = useMemo<SortableColumn<TatUnit>[]>(
    () => [
      { key: "name", header: childLabel(level, locale).one, cell: (u) => unitLabel(u, locale), sortValue: (u) => u.name, className: "min-w-[120px]" },
      {
        key: "class",
        header: t("Classe TAT", "TAT class"),
        cell: (u) => {
          const meta = classMeta(classify(u.counts));
          return <StatusBadge label={tatLabel(meta, locale)} color={meta.color} />;
        },
        sortValue: (u) => severity(u.counts),
      },
      { key: "share", header: `% <${TARGET_DAYS}`, align: "right", cell: (u) => <ShareCell share={withinTarget(u.counts)} />, sortValue: (u) => withinTarget(u.counts) ?? -1 },
      { key: "total", header: t("Amostras", "Samples"), align: "right", cell: (u) => formatNumber(totalOf(u.counts)), sortValue: (u) => totalOf(u.counts) },
    ],
    [level, locale, t],
  );

  const weekly = useMemo(() => view?.weekly ?? [], [view]);
  const trend = useMemo(
    () => ({
      values: weekly.map((c) => {
        const s = withinTarget(c);
        return s === null ? null : Math.round(s * 1000) / 10;
      }),
      colors: weekly.map((c) => classMeta(classify(c)).color),
      classes: weekly.map((c) => tatLabel(classMeta(classify(c)), locale)),
    }),
    [weekly, locale],
  );

  return (
    <ReportCard
      title={title}
      subtitle={path ? `${path} · ${period}` : period}
      cardId={ids.detail}
      loading={loading}
      error={error}
      empty={false}
      onRetry={onRetry}
      excel={() => (view ? toExcel(view.area, view.children, view.childLevel, locale) : { header: [], rows: [] })}
      documentation={docs}
    >
      {!province || !view ? (
        <Empty labels={labels} />
      ) : (
        <div className="flex flex-col gap-4">
          <Section title={t(`% de amostras transportadas em <${TARGET_DAYS} dias`, `% of samples transported in <${TARGET_DAYS} days`)}>
            {(() => {
              const meta = classMeta(classify(view.area.counts));
              const share = withinTarget(view.area.counts);
              const total = totalOf(view.area.counts);
              return (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="flex items-baseline gap-2">
                      <span className="text-[32px] leading-10 font-bold text-[#1C252E] tabular-nums dark:text-white">{formatShare(share)}</span>
                      <span className="text-sm text-[#637381] dark:text-[#919EAB]">{t("alvo", "target")} {Math.round(TARGET * 100)}%</span>
                    </span>
                    <StatusBadge label={tatLabel(meta, locale)} color={meta.color} size="md" />
                  </div>
                  <TargetProgress value={share} target={TARGET} size="md" />
                  {locale === "en" ? (
                    <p className="text-[13px] text-[#637381] dark:text-[#919EAB]">
                      Total of <b className="text-[#1C252E] tabular-nums dark:text-white">{formatNumber(total)}</b> samples in the period ·{" "}
                      <b className="text-[#1C252E] tabular-nums dark:text-white">{formatNumber(view.area.counts[0] + view.area.counts[1])}</b> within target
                    </p>
                  ) : (
                    <p className="text-[13px] text-[#637381] dark:text-[#919EAB]">
                      Total de <b className="text-[#1C252E] tabular-nums dark:text-white">{formatNumber(total)}</b> amostras no período ·{" "}
                      <b className="text-[#1C252E] tabular-nums dark:text-white">{formatNumber(view.area.counts[0] + view.area.counts[1])}</b> dentro do alvo
                    </p>
                  )}
                </>
              );
            })()}
          </Section>

          <Section title={t("Distribuição por intervalo (dias)", "Distribution by interval (days)")}>
            <DistributionBar segments={toSegments(view.area.counts, locale)} />
            <p className="flex items-center gap-2 rounded-lg bg-[rgba(145,158,171,0.08)] px-3 py-2 text-[13px] text-[#637381] dark:text-[#919EAB]">
              <Info aria-hidden className="size-4 shrink-0" />
              {t("Amostras sem data de recepção no laboratório:", "Samples without a laboratory reception date:")} <b className="text-[#1C252E] tabular-nums dark:text-white">{formatNumber(view.area.noReceptionDate)}</b>
            </p>
          </Section>

          <Section
            title={t("Evolução semanal", "Weekly trend")}
            aside={t(`% <${TARGET_DAYS} dias · ${weeks.length} semanas`, `% <${TARGET_DAYS} days · ${weeks.length} weeks`)}
          >
            <WeeklyTrend
              id={`${ids.detail}-trend`}
              labels={weeks.map((w) => w.label)}
              values={trend.values}
              target={Math.round(TARGET * 100)}
              selected={range}
              detail={(i) => `${formatNumber(totalOf(weekly[i] ?? [0, 0, 0, 0]))} ${t("amostras", "samples")}`}
              classColors={trend.colors}
              classLabels={trend.classes}
              color={trendColor}
              height={150}
            />
          </Section>

          <Section title={`${childLabel(level, locale).many} · ${t("pior desempenho primeiro", "worst performance first")}`}>
            <SortableTable
              id={`${ids.detail}-table`}
              label={`${childLabel(level, locale).many}: ${title}`}
              columns={columns}
              rows={view.children}
              rowKey={(u) => u.name}
              defaultSort={{ key: "class", direction: "desc" }}
              search={
                view.children.length > 8
                  ? { placeholder: `${t("Procurar", "Search")} ${childLabel(level, locale).one.toLowerCase()}`, text: (u) => unitLabel(u, locale) }
                  : undefined
              }
              loading={loading}
              emptyMessage={t("Sem dados no período.", "No data in the period.")}
              maxHeight={360}
            />
          </Section>
        </div>
      )}
    </ReportCard>
  );
}
