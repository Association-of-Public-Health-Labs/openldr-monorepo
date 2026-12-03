"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "../../../components/ui/dialog";
import { DIALOG_BUTTON_OUTLINE, DIALOG_BUTTON_PRIMARY } from "../../../lib/dialog-styles";
import { DateRangeField } from "../../molecules/dates/DateRangeField";
import { initialRange, type IsoRange } from "../../molecules/dates/date-range";
import { useT } from "../../../i18n/store";

export type DateRangeProps = {
  open: boolean;
  initialDates?: [string, string];
  handleSubmit?: (dates: [string, string]) => void;
  onClose?: () => void;
};

/** "Editar período": the card's date range. Same props and behaviour as the MUI dialog it replaces. */
export function DateRange({ open = false, initialDates, handleSubmit, onClose }: DateRangeProps) {
  const t = useT();
  const [dates, setDates] = useState<IsoRange>(() => initialRange(initialDates));

  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose?.()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{t("Selecione o intervalo", "Select the range")}</DialogTitle>
          <DialogDescription>{t("Os dados do relatório são filtrados por este período.", "The report data is filtered by this period.")}</DialogDescription>
        </DialogHeader>
        <DateRangeField value={dates} onChange={setDates} />
        <DialogFooter className="pt-2">
          <button type="button" className={DIALOG_BUTTON_OUTLINE} onClick={() => onClose?.()}>
            {t("Cancelar", "Cancel")}
          </button>
          <button
            type="button"
            className={DIALOG_BUTTON_PRIMARY}
            onClick={() => {
              handleSubmit?.(dates);
              onClose?.();
            }}
          >
            {t("Aplicar", "Apply")}
          </button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
