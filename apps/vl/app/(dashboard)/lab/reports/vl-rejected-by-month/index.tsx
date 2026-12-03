"use client";

import { useI18n } from "@repo/design_system/i18n/store";
import { VlLabReportCard as LabReportCard } from "@/components/vl-lab-report-card";
import { fetchData, toChart, toExcel } from "./actions";
import { CARD_ID, TITLE } from "./constants";
import Docs from "./docs";

type Rows = Parameters<typeof toChart>[0];

export default function VlRejectedByMonth() {
  const { locale, t } = useI18n();
  return (
    <LabReportCard
      cardId={CARD_ID}
      title={t(TITLE)}
      fetchData={fetchData}
      toChart={(rows: Rows) => toChart(rows, locale)}
      toExcel={(rows: Rows) => toExcel(rows, locale)}
      documentation={<Docs />}
    />
  );
}
