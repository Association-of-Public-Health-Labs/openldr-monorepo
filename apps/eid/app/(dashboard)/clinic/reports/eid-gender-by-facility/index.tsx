"use client";

import { useState } from "react";
import { FacilityReportCard } from "@repo/design_system/app/organisms/report/facility-report-card";
import { useI18n } from "@repo/design_system/i18n/store";
import { SegmentedSwitch } from "@repo/design_system/app/molecules/tabs/SegmentedSwitch";
import { DEFAULT_GENDER_TAB, genderTabs, genderExtraParams, genderPatientParams, genderTitle, type GenderTab } from "@/lib/eid/gender-tabs";
import { patientColumns } from "@/lib/eid/patients";
import type { GenderByFacility } from "@/lib/eid/types";
import { toChart, toExcel } from "./actions";
import { CARD_ID, ENDPOINT, TITLE, TITLE_EN } from "./constants";
import Docs from "./docs";

export default function EidGenderByFacility() {
  const { locale, t } = useI18n();
  const [tab, setTab] = useState<GenderTab>(DEFAULT_GENDER_TAB);
  return (
    <FacilityReportCard<GenderByFacility>
      cardId={CARD_ID}
      title={genderTitle(t(TITLE, TITLE_EN), tab, locale)}
      endpoint={ENDPOINT}
      toChart={(rows) => toChart(rows, locale)}
      toExcel={(rows, level) => toExcel(rows, level, locale)}
      documentation={<Docs />}
      chart="combo"
      stacked
      drill
      patientColumns={patientColumns(locale)}
      patientParams={genderPatientParams(tab)}
      extraParams={genderExtraParams(tab)}
      onRestart={() => setTab(DEFAULT_GENDER_TAB)}
      controls={<SegmentedSwitch<GenderTab> items={genderTabs(locale)} value={tab} onChange={setTab} rootClassName="w-full" className="mx-4 ml-auto" />}
    />
  );
}
