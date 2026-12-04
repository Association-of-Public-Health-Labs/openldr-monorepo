"use client";

import { useState } from "react";
import { EidLabReportCard } from "@/components/eid-lab-report-card";
import { useI18n } from "@repo/design_system/i18n/store";
import { SegmentedSwitch } from "@repo/design_system/app/molecules/tabs/SegmentedSwitch";
import { extraParamsFor, fetchData, titleSuffixFor, toChart, toExcel } from "./actions";
import { CARD_ID, DEFAULT_TAB, TAB_LABELS, TABS, TITLE, TITLE_EN, type TestedTab } from "./constants";
import Docs from "./docs";

export default function EidTestedByMonth() {
  const { locale, t } = useI18n();
  const tabs = TABS.map((tab) => ({ value: tab.value, label: t(TAB_LABELS[tab.value]) }));
  const [tab, setTab] = useState<TestedTab>(DEFAULT_TAB);
  return (
    <EidLabReportCard
      labKind="all"
      cardId={CARD_ID}
      title={t(TITLE, TITLE_EN)}
      titleSuffix={titleSuffixFor(tab, locale)}
      fetchData={fetchData}
      toChart={(rows) => toChart(rows, locale)}
      toExcel={(rows) => toExcel(rows, locale)}
      onRestart={() => setTab(DEFAULT_TAB)}
      extraParams={extraParamsFor(tab)}
      controls={<SegmentedSwitch<TestedTab> items={tabs} value={tab} onChange={setTab} rootClassName="w-full" className="mx-4 ml-auto" />}
      documentation={<Docs />}
    />
  );
}
