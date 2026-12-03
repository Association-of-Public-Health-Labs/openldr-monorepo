"use client";

import { useT } from "@repo/design_system/i18n/store";
import { CardDocs } from "@/components/card-docs";
import { ENDPOINT } from "./constants";

export default function Docs() {
  const t = useT();
  return (
    <CardDocs
      overview={t("Amostras testadas por local requisitante, separadas por resultado.", "Tested samples by requesting location, split by result.")}
      legend={[
        { label: t("CV > 1000", "VL > 1000"), color: "#fb8c00", description: t("Amostras não suprimidas.", "Unsuppressed samples.") },
        { label: t("CV < 1000", "VL < 1000"), color: "#ef5350", description: t("Amostras suprimidas.", "Suppressed samples.") },
      ]}
      reading={[
        t("CV > 1000: não suprimida.", "VL > 1000: unsuppressed."),
        t("CV < 1000: suprimida.", "VL < 1000: suppressed."),
      ]}
      filters={[
        t("Editar filtros: nível (Província, Distrito ou Unidade Sanitária), locais e período (por omissão, últimos 12 meses).", "Edit filters: level (Province, District or Health Facility), locations and period (by default, the last 12 months)."),
        t("Clique numa barra para descer de nível: província → distrito → unidade sanitária. Na unidade sanitária, os Administradores vêem a lista de pacientes.", "Click a bar to go down a level: province → district → health facility. At the health facility, Administrators see the patient list."),
      ]}
      notes={[
        t("Período pela data de análise.", "Period by analysis date."),
      ]}
      endpoint={ENDPOINT}
    />
  );
}
