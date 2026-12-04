"use client";

import { useState } from "react";
import { ReportCard } from "@repo/design_system/app/organisms/report/report-card";
import { useI18n } from "@repo/design_system/i18n/store";
import { IndicatorsTable } from "@repo/design_system/app/molecules/tables/IndicatorsTable";
import { LineTabs } from "@repo/design_system/app/molecules/tabs/LineTabs";
import { useRangeReport } from "@repo/design_system/hooks/report/use-report";
import { CARD_ID, DEFAULT_TAB, TAB_LABELS, TABS, TITLE, TITLE_EN, type IndicatorsTab } from "./constants";
import { exportSubtitleFor, fetchData, indicatorsHeader, toExcel, toTable } from "./actions";
import Docs from "./docs";

export default function EidKeyIndicators() {
  const { locale, t } = useI18n();
  const [labType, setLabType] = useState<IndicatorsTab>(DEFAULT_TAB);
  // The tab is a dep, so switching it reloads and the request gate drops the slower old response.
  const r = useRangeReport((range, token) => fetchData(range, labType, token), undefined, [labType]);
  const rows = r.data?.rows ?? [];
  const table = toTable(rows, locale);
  const tabs = TABS.map((tab) => ({ value: tab.value, label: t(TAB_LABELS[tab.value]) }));
  return (
    <ReportCard
      title={t(TITLE, TITLE_EN)}
      subtitle={r.subtitle}
      exportSubtitle={exportSubtitleFor(r.exportSubtitle, r.data, labType, locale)}
      cardId={CARD_ID}
      reportType="national"
      loading={r.loading}
      error={r.error}
      empty={rows.length === 0}
      onRetry={r.retry}
      onSubmit={r.onSubmit}
      onRestart={() => {
        setLabType(DEFAULT_TAB);
        r.onRestart();
      }}
      excel={() => toExcel(rows, locale)}
      documentation={<Docs />}
      // As TB's key indicators: line tabs across the card, above the table (in `controls`, so they stay when a tab is empty).
      controls={<LineTabs<IndicatorsTab> items={tabs} value={labType} onChange={setLabType} className="-mx-4 mb-5" />}
    >
      <IndicatorsTable label={t(TITLE, TITLE_EN)} columns={[indicatorsHeader(locale), ...table.columns]} rows={table.rows} />
    </ReportCard>
  );
}
