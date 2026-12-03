"use client";

import { PatientsSearchCard } from "@repo/design_system/app/organisms/report/patients-search-card";
import { useMemo } from "react";
import { useI18n } from "@repo/design_system/i18n/store";
import { fetchPatients, patientColumns, patientHeaders, patientToRow, type PatientEndpoint, type PatientRow } from "@/lib/vl/patients";
import type { Params } from "@/lib/vl/api";
import { CARD_ID, PER_PAGE_OPTIONS, TITLE } from "./constants";
import { searchModes } from "./actions";
import Docs from "./docs";

const fetchPage = (endpoint: string, params: Params, page: number, perPage: number, token: string | null) =>
  fetchPatients(endpoint as PatientEndpoint, params, page, perPage, token);

export default function VlPatientsSearch() {
  const { locale, t } = useI18n();
  const modes = useMemo(() => searchModes(locale), [locale]);
  const headers = useMemo(() => patientHeaders(locale), [locale]);
  const toSheetRow = useMemo(() => (row: PatientRow) => patientToRow(row, locale), [locale]);
  return (
    <PatientsSearchCard
      cardId={CARD_ID}
      title={t(TITLE)}
      documentation={<Docs />}
      modes={modes}
      columns={patientColumns(locale)}
      fetchPage={fetchPage}
      toSheetRow={toSheetRow}
      sheetHeaders={headers}
      perPageOptions={PER_PAGE_OPTIONS}
    />
  );
}
