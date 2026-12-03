"use client";

import { useState } from "react";
import { FacilityReportCard } from "@repo/design_system/app/organisms/report/facility-report-card";
import { useI18n } from "@repo/design_system/i18n/store";
import { TatSegmentSelect } from "@/components/tat-segment-select";
import { patientColumns } from "@/lib/eid/patients";
import { categoryParams, DEFAULT_CATEGORY, segmentTitle } from "@/lib/eid/tat-segment";
import type { TatDaysByFacility } from "@/lib/eid/types";
import { toChart, toExcel } from "./actions";
import { CARD_ID, ENDPOINT, PATIENT_PARAMS, TITLE, TITLE_EN } from "./constants";
import Docs from "./docs";

export default function EidTatDaysByFacility() {
  const { locale, t } = useI18n();
  const [category, setCategory] = useState(DEFAULT_CATEGORY);
  return (
    <FacilityReportCard<TatDaysByFacility>
      cardId={CARD_ID}
      title={segmentTitle(t(TITLE, TITLE_EN), category, locale)}
      endpoint={ENDPOINT}
      toChart={(rows) => toChart(rows, locale)}
      toExcel={(rows, level) => toExcel(rows, level, locale)}
      documentation={<Docs />}
      chart="stacked"
      drill
      patientColumns={patientColumns(locale)}
      patientParams={PATIENT_PARAMS}
      extraParams={categoryParams(category)}
      onRestart={() => setCategory(DEFAULT_CATEGORY)}
      controls={<TatSegmentSelect value={category} onChange={setCategory} />}
    />
  );
}
