"use client";

import { useState } from "react";
import { PiMicrosoftExcelLogoFill } from "react-icons/pi";
import { formatNumber } from "../../../lib/format-number";
import { exportSheet } from "../../../lib/report/export/excel";
import { patientsSheet, type PatientColumn } from "../../../lib/report/patients";
import type { PatientsDialogState } from "../../../hooks/report/use-facility-report";
import { CardMessage } from "./card-message";
import { PatientsTable, PatientsTableSkeleton } from "./patients-table";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "../../../components/ui/dialog";
import { DIALOG_BUTTON_OUTLINE, DIALOG_BUTTON_PRIMARY } from "../../../lib/dialog-styles";
import { useT } from "../../../i18n/store";

export function PatientsDialog({
  state,
  columns,
  subtitle,
  onClose,
}: {
  state: PatientsDialogState;
  columns: PatientColumn[];
  subtitle: string;
  onClose: () => void;
}) {
  const t = useT();
  const [exportError, setExportError] = useState<string | null>(null);
  const title = `${t("Pacientes", "Patients")} — ${state.title}`;
  const ready = !state.loading && !state.error && state.rows.length > 0;
  return (
    <Dialog open={state.open} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-[95vw] gap-5 sm:max-w-6xl">
        <DialogHeader>
          <DialogTitle className="pr-10">{title}</DialogTitle>
          <DialogDescription>
            {subtitle}
            {ready && (
              <span className="ml-2 inline-flex h-6 items-center rounded-md bg-[rgba(145,158,171,0.16)] px-1.5 text-xs font-bold text-[#637381] tabular-nums dark:text-[#919EAB]">
                {formatNumber(state.total)} {t("pacientes", "patients")}
              </span>
            )}
          </DialogDescription>
        </DialogHeader>

        {state.loading ? (
          <PatientsTableSkeleton columns={columns} />
        ) : state.error ? (
          <CardMessage tone="error" message={state.error} />
        ) : state.rows.length === 0 ? (
          <CardMessage tone="empty" message={t("Nenhum paciente encontrado.", "No patients found.")} />
        ) : (
          <>
            {state.total > state.rows.length && (
              <p className="rounded-lg bg-[rgba(0,184,217,0.08)] px-3 py-2 text-sm text-[#006C9C] dark:text-[#61F3F3]">
                {t(
                  `A mostrar ${formatNumber(state.rows.length)} de ${formatNumber(state.total)}. Use a página Pacientes para a lista completa.`,
                  `Showing ${formatNumber(state.rows.length)} of ${formatNumber(state.total)}. Use the Patients page for the full list.`,
                )}
              </p>
            )}
            <PatientsTable rows={state.rows} columns={columns} />
          </>
        )}
        {exportError && <p role="alert" className="text-sm text-[#B71D18] dark:text-[#FFAC82]">{exportError}</p>}

        <DialogFooter>
          <button
            type="button"
            className={`${DIALOG_BUTTON_OUTLINE} inline-flex items-center gap-2`}
            disabled={state.rows.length === 0}
            onClick={() => {
              try {
                setExportError(null);
                exportSheet(title, subtitle, patientsSheet(columns, state.rows)).catch(() =>
                  setExportError(t("Não foi possível exportar para Excel.", "Could not export to Excel.")),
                );
              } catch {
                setExportError(t("Não foi possível exportar para Excel.", "Could not export to Excel."));
              }
            }}
          >
            <PiMicrosoftExcelLogoFill aria-hidden className="size-5 text-[#22C55E]" />
            {t("Exportar para Excel", "Export to Excel")}
          </button>
          <button type="button" className={DIALOG_BUTTON_PRIMARY} onClick={onClose}>{t("Fechar", "Close")}</button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
