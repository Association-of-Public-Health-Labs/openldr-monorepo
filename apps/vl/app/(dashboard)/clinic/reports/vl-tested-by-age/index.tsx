"use client";

import { useI18n } from "@repo/design_system/i18n/store";
import { useState } from "react";
import { TbAdjustmentsHorizontal } from "react-icons/tb";
import { AgeRangeDialog } from "@/components/age-range-dialog";
import { FacilityReportCard } from "@repo/design_system/app/organisms/report/facility-report-card";
import { patientColumns, patientFilterParams } from "@/lib/vl/patients";
import { ageRangeParam, DEFAULT_AGE_RANGE, type AgeRange } from "@/lib/vl/age";
import { CARD_ID, ENDPOINT, patientFiltersFor, TITLE } from "./constants";
import { toChart, toExcel } from "./actions";
import Docs from "./docs";

type Rows = Parameters<typeof toChart>[0];

export default function VlTestedByAge() {
  const { locale, t } = useI18n();
  const [age, setAge] = useState<AgeRange>(DEFAULT_AGE_RANGE);
  const [open, setOpen] = useState(false);
  return (
    <>
      <FacilityReportCard
        cardId={CARD_ID}
        title={t(TITLE)}
        endpoint={ENDPOINT}
        toChart={(rows: Rows) => toChart(rows, locale)}
        toExcel={(rows: Rows, level: string) => toExcel(rows, level, locale)}
        documentation={<Docs />}
        patientParams={patientFilterParams(patientFiltersFor(age))}
        patientColumns={patientColumns(locale)}
        extraParams={{ age_range: ageRangeParam(age) }}
        footer={<p>{t("Idade", "Age")}: {age[0]}-{age[1]} {t("anos", "years")}</p>}
        extraOptions={[
          {
            label: t("Alterar faixa etária", "Change age group"),
            icon: <TbAdjustmentsHorizontal size={20} />,
            type: "primary",
            action: () => setOpen(true),
          },
        ]}
        drill
      />
      <AgeRangeDialog
        open={open}
        onOpenChange={setOpen}
        value={age}
        onApply={(next) => {
          setAge(next);
          setOpen(false);
        }}
      />
    </>
  );
}
