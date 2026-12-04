"use client";

import { useState } from "react";
import { EidLabReportCard } from "@/components/eid-lab-report-card";
import { useI18n } from "@repo/design_system/i18n/store";
import { TatSegmentSelect } from "@/components/tat-segment-select";
import { fetchData, extraParamsFor, titleFor, toChart, toExcel } from "./actions";
import { CARD_ID, DEFAULT_CATEGORY } from "./constants";
import Docs from "./docs";

export default function EidTrlByLab() {
  const { locale } = useI18n();
  const [category, setCategory] = useState(DEFAULT_CATEGORY);
  return (
    <EidLabReportCard
      labKind="conventional"
      cardId={CARD_ID}
      title={titleFor(category, locale)}
      fetchData={fetchData}
      toChart={(rows) => toChart(rows, locale)}
      toExcel={(rows) => toExcel(rows, locale)}
      extraParams={extraParamsFor(category)}
      onRestart={() => setCategory(DEFAULT_CATEGORY)}
      controls={<TatSegmentSelect value={category} onChange={setCategory} />}
      documentation={<Docs />}
    />
  );
}
