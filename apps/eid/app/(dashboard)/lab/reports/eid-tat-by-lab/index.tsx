"use client";

import { EidLabReportCard } from "@/components/eid-lab-report-card";
import { useI18n } from "@repo/design_system/i18n/store";
import type { TatByLab } from "@/lib/eid/types";
import { codeOf, fetchData, labelOf, toChart, toExcel } from "./actions";
import { CARD_ID, DRILL_START, TITLE, TITLE_EN } from "./constants";
import Docs from "./docs";

export default function EidTatByLab() {
  const { locale, t } = useI18n();
  return (
    <EidLabReportCard<TatByLab>
      labKind="conventional"
      cardId={CARD_ID}
      title={t(TITLE, TITLE_EN)}
      fetchData={fetchData}
      toChart={(rows) => toChart(rows, locale)}
      toExcel={(rows, level) => toExcel(rows, level, locale)}
      drill={{ start: DRILL_START, codeOf, labelOf }}
      documentation={<Docs />}
    />
  );
}
