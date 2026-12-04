"use client";

import { useMemo, useState } from "react";
import { SortableTable, type SortableColumn } from "@repo/design_system/app/molecules/tables/SortableTable";
import { SegmentedSwitch } from "@repo/design_system/app/molecules/tabs/SegmentedSwitch";
import { ReportCard } from "@repo/design_system/app/organisms/report/report-card";
import { useReport } from "@repo/design_system/hooks/report/use-report";
import { useI18n } from "@repo/design_system/i18n/store";
import { formatPeriodPt, formatRangePt, lastYear, type DateRange } from "@repo/design_system/lib/report/dates";
import type { HistoryRow } from "@/lib/monitoring/types";
import { CARD_ID, STATE_TABS, TITLE } from "./constants";
import { durationLabel, fetchData, formatMaputo, stateLabel, toExcel, type StateFilter } from "./actions";
import Docs from "./docs";

const time = (iso: string | null) => (iso ? Date.parse(iso) : 0);

export default function ConnectivityHistory({ code, hostName }: { code: string | null; hostName: string }) {
  const { locale, t } = useI18n();
  const [range, setRange] = useState<DateRange>(() => lastYear());
  const [state, setState] = useState<StateFilter>("Todos");
  const report = useReport(() => (code ? fetchData(code, state, range) : Promise.resolve([])), [code, state, range]);
  const rows = report.data ?? [];

  const stateTabs = useMemo(() => STATE_TABS.map((x) => ({ value: x.value, label: t(x.label) })), [t]);
  const stateText = stateTabs.find((x) => x.value === state)?.label ?? state;
  const title = t(TITLE);

  const columns = useMemo<SortableColumn<HistoryRow>[]>(() => [
    { key: "id", header: "ID", cell: (r) => <span className="font-mono text-xs">{r.id.slice(0, 8)}</span>, sortValue: (r) => r.id, secondary: true },
    {
      key: "state", header: t("Estado", "Status"), sortValue: (r) => r.state,
      cell: (r) => (
        <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${r.state === "Pendente" ? "bg-destructive/15 text-destructive" : "bg-success/15 text-success"}`}>{stateLabel(r.state, locale)}</span>
      ),
    },
    { key: "wentOffline", header: t("Ficou offline", "Went offline"), cell: (r) => formatMaputo(r.wentOffline), sortValue: (r) => time(r.wentOffline) },
    { key: "wentOnline", header: t("Ficou online", "Came online"), cell: (r) => formatMaputo(r.wentOnline), sortValue: (r) => time(r.wentOnline) },
    { key: "duration", header: t("Tempo offline", "Time offline"), align: "right", cell: (r) => durationLabel(r, locale), sortValue: (r) => r.offlineDurationMs ?? 0 },
    { key: "createdAt", header: t("Criado em", "Created"), cell: (r) => formatMaputo(r.createdAt), sortValue: (r) => time(r.createdAt), secondary: true },
    { key: "updatedAt", header: t("Actualizado", "Updated"), cell: (r) => formatMaputo(r.updatedAt), sortValue: (r) => time(r.updatedAt), secondary: true },
  ], [t, locale]);

  return (
    <ReportCard
      title={title}
      subtitle={formatPeriodPt(range, undefined, locale)}
      exportSubtitle={`${hostName} | ${formatRangePt(range, locale)} | ${stateText}`}
      cardId={CARD_ID}
      reportType="national"
      loading={report.loading}
      error={report.error}
      // The table shows its own empty message.
      empty={false}
      onRetry={report.retry}
      onSubmit={(dates: [string, string]) => setRange({ start: dates[0], end: dates[1] })}
      onRestart={() => {
        setRange(lastYear());
        setState("Todos");
      }}
      excel={() => toExcel(rows, locale)}
      documentation={<Docs />}
      controls={<SegmentedSwitch<StateFilter> items={stateTabs} value={state} onChange={setState} rootClassName="w-full" className="mx-4 ml-auto" />}
    >
      <SortableTable
        id={`${CARD_ID}-table`}
        label={`${title}: ${hostName}`}
        columns={columns}
        rows={rows}
        rowKey={(r) => r.id}
        defaultSort={{ key: "wentOffline", direction: "desc" }}
        search={{ placeholder: t("Procurar pelo ID", "Search by ID"), text: (r) => r.id }}
        loading={report.loading}
        emptyMessage={t("Sem dados para o período e filtros seleccionados.", "No data for the selected period and filters.")}
        maxHeight={480}
      />
    </ReportCard>
  );
}
