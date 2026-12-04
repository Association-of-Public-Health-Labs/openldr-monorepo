"use client";

import { FacilityReportCard } from "@repo/design_system/app/organisms/report/facility-report-card";
import { useI18n } from "@repo/design_system/i18n/store";
import { patientColumns } from "@/lib/eid/patients";
import type { RejectedByFacility } from "@/lib/eid/types";
import { toChart, toExcel } from "./actions";
import { CARD_ID, ENDPOINT, PATIENT_PARAMS, TITLE, TITLE_EN } from "./constants";
import Docs from "./docs";

export default function EidRejectedByFacility() {
  const { locale, t } = useI18n();
  return (
    <FacilityReportCard<RejectedByFacility>
      cardId={CARD_ID}
      title={t(TITLE, TITLE_EN)}
      endpoint={ENDPOINT}
      toChart={(rows) => toChart(rows, locale)}
      toExcel={(rows, level) => toExcel(rows, level, locale)}
      documentation={<Docs />}
      chart="stacked"
      drill
      patientColumns={patientColumns(locale)}
      patientParams={PATIENT_PARAMS}
    />
  );
}
