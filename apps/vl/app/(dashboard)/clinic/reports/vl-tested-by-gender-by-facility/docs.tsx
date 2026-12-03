"use client";

import { useT } from "@repo/design_system/i18n/store";
import { CardDocs } from "@/components/card-docs";
import { ENDPOINT } from "./constants";

export default function Docs() {
  const t = useT();
  return (
    <CardDocs
      overview={t("Amostras testadas por local e sexo, separadas por resultado.", "Tested samples by location and sex, split by result.")}
      legend={[
        { label: t("Homens (CV < 1000)", "Men (VL < 1000)"), color: "#00b000", description: t("Homens com carga viral suprimida.", "Men with a suppressed viral load.") },
        { label: t("Homens (CV > 1000)", "Men (VL > 1000)"), color: "rgba(0,176,0,0.4)", description: t("Homens com carga viral não suprimida.", "Men with an unsuppressed viral load.") },
        { label: t("Mulheres (CV < 1000)", "Women (VL < 1000)"), color: "#e74c3c", description: t("Mulheres com carga viral suprimida.", "Women with a suppressed viral load.") },
        { label: t("Mulheres (CV > 1000)", "Women (VL > 1000)"), color: "rgba(231,76,60,0.4)", description: t("Mulheres com carga viral não suprimida.", "Women with an unsuppressed viral load.") },
      ]}
      reading={[
        t("Por local, uma coluna para homens e outra para mulheres; a parte clara indica CV > 1000.", "Per location, one column for men and another for women; the light part shows VL > 1000."),
      ]}
      filters={[
        t("Editar filtros: nível (Província, Distrito ou Unidade Sanitária), locais e período (por omissão, últimos 12 meses).", "Edit filters: level (Province, District or Health Facility), locations and period (by default, the last 12 months)."),
        t("Clique numa barra para descer de nível: província → distrito → unidade sanitária. Na unidade sanitária, os Administradores vêem a lista de pacientes.", "Click a bar to go down a level: province → district → health facility. At the health facility, Administrators see the patient list."),
      ]}
      notes={[
        t("Sexo segundo o código HL7 (M/F).", "Sex according to the HL7 code (M/F)."),
      ]}
      endpoint={ENDPOINT}
    />
  );
}
