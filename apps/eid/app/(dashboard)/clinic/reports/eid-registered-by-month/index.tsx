"use client";

import { FacilityReportCard } from "@repo/design_system/app/organisms/report/facility-report-card";
import { useI18n } from "@repo/design_system/i18n/store";
import type { RegisteredByFacilityByMonth } from "@/lib/eid/types";
import { toChart, toExcel } from "./actions";
import { CARD_ID, ENDPOINT, TITLE, TITLE_EN } from "./constants";
import Docs from "./docs";

export default function EidRegisteredByMonthFacility() {
  const { locale, t } = useI18n();
  return (
    <FacilityReportCard<RegisteredByFacilityByMonth>
      cardId={CARD_ID}
      title={t(TITLE, TITLE_EN)}
      endpoint={ENDPOINT}
      toChart={(rows) => toChart(rows, locale)}
      toExcel={(rows) => toExcel(rows, locale)}
      documentation={<Docs />}
      chart="combo"
    />
  );
}
