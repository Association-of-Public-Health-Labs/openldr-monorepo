"use client";

import { ReportCard } from "@repo/design_system/app/organisms/report/report-card";
import { useI18n } from "@repo/design_system/i18n/store";
import { ComboChart } from "@repo/design_system/app/organisms/report/charts/combo-chart";
import { useRangeReport } from "@repo/design_system/hooks/report/use-report";
import { chartDomId } from "@repo/design_system/lib/report/export/chart-id";
import { CARD_ID, TITLE, TITLE_EN } from "./constants";
import { fetchData, toChart, toExcel } from "./actions";
import Docs from "./docs";

export default function EidPositivity() {
  const { locale, t } = useI18n();
  const r = useRangeReport(fetchData);
  const rows = r.data ?? [];
  const chart = toChart(rows, locale);
  return (
    <ReportCard
      title={t(TITLE, TITLE_EN)}
      subtitle={r.subtitle}
      exportSubtitle={r.exportSubtitle}
      cardId={CARD_ID}
      reportType="national"
      loading={r.loading}
      error={r.error}
      empty={rows.length === 0}
      onRetry={r.retry}
      onSubmit={r.onSubmit}
      onRestart={r.onRestart}
      excel={() => toExcel(rows, locale)}
      documentation={<Docs />}
    >
      <ComboChart
        id={chartDomId(CARD_ID)}
        labels={chart.labels}
        series={chart.series}
        height={440}
        yTitles={[t("Amostras", "Samples"), t("Positividade (%)", "Positivity (%)")]}
        axes={[{ format: "count" }, { min: 0, format: "percent" }]}
      />
    </ReportCard>
  );
}
