"use client";

import { EidLabReportCard } from "@/components/eid-lab-report-card";
import { useI18n } from "@repo/design_system/i18n/store";
import { fetchData, toChart, toExcel } from "./actions";
import { CARD_ID, TITLE, TITLE_EN } from "./constants";
import Docs from "./docs";

export default function EidEquipmentByMonth() {
  const { locale, t } = useI18n();
  return (
    <EidLabReportCard
      labKind="conventional"
      cardId={CARD_ID}
      title={t(TITLE, TITLE_EN)}
      fetchData={fetchData}
      toChart={(rows) => toChart(rows, locale)}
      toExcel={(rows) => toExcel(rows, locale)}
      documentation={<Docs />}
    />
  );
}
