"use client";

import { useI18n } from "@repo/design_system/i18n/store";
import { FacilityReportCard } from "@repo/design_system/app/organisms/report/facility-report-card";
import { CARD_ID, ENDPOINT, PIE_COLORS, TITLE } from "./constants";
import { toChart, toExcel } from "./actions";
import Docs from "./docs";

type Rows = Parameters<typeof toChart>[0];

export default function VlTestReasons() {
  const { locale, t } = useI18n();
  return (
    <FacilityReportCard
      cardId={CARD_ID}
      title={t(TITLE)}
      endpoint={ENDPOINT}
      toChart={(rows: Rows) => toChart(rows, locale)}
      toExcel={(rows: Rows, level: string) => toExcel(rows, level, locale)}
      documentation={<Docs />}
      chart="donut"
      pieColors={PIE_COLORS}
    />
  );
}
