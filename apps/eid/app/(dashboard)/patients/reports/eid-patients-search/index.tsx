"use client";

import { PatientsSearchCard } from "@repo/design_system/app/organisms/report/patients-search-card";
import { useCallback, useMemo } from "react";
import { useI18n } from "@repo/design_system/i18n/store";
import { fetchPage, patientColumns, patientHeaders, toSheetRow, type EidPatientRow } from "@/lib/eid/patients";
import { CARD_ID, PER_PAGE_OPTIONS, TITLE, TITLE_EN } from "./constants";
import { searchModes } from "./actions";
import Docs from "./docs";

export default function EidPatientsSearch() {
  const { locale, t } = useI18n();
  const modes = useMemo(() => searchModes(locale), [locale]);
  const headers = useMemo(() => patientHeaders(locale), [locale]);
  const sheetRow = useCallback((row: EidPatientRow) => toSheetRow(row, locale), [locale]);
  return (
    <PatientsSearchCard
      cardId={CARD_ID}
      title={t(TITLE, TITLE_EN)}
      documentation={<Docs />}
      modes={modes}
      columns={patientColumns(locale)}
      fetchPage={fetchPage}
      toSheetRow={sheetRow}
      sheetHeaders={headers}
      perPageOptions={PER_PAGE_OPTIONS}
    />
  );
}
