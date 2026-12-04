"use client";

import { ReportCard } from "@repo/design_system/app/organisms/report/report-card";
import { IndicatorsTable } from "@repo/design_system/app/molecules/tables/IndicatorsTable";
import { useRangeReport } from "@repo/design_system/hooks/report/use-report";
import { CARD_ID, TITLE } from "./constants";
import { useI18n } from "@repo/design_system/i18n/store";
import { fetchData, indicatorsHeader, toExcel, toTable } from "./actions";
import Docs from "./docs";

export default function VlIndicatorsSummary() {
  const { locale, t } = useI18n();
  const r = useRangeReport(fetchData);
  const rows = r.data ?? [];
  const table = toTable(rows, locale);
  return (
    <ReportCard
      title={t(TITLE)}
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
      <IndicatorsTable label={t(TITLE)} columns={[indicatorsHeader(locale), ...table.columns]} rows={table.rows} />
    </ReportCard>
  );
}
