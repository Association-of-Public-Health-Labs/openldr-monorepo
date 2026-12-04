"use client";

import { useT } from "@repo/design_system/i18n/store";
import { CardDocs } from "@/components/card-docs";
import { ENDPOINT } from "./constants";

export default function Docs() {
  const t = useT();
  return (
    <CardDocs
      overview={t("Amostras testadas na faixa etária seleccionada, por local requisitante.", "Tested samples in the selected age group, by requesting location.")}
      legend={[
        { label: t("CV > 1000", "VL > 1000"), color: "#fb8c00", description: t("Amostras não suprimidas.", "Unsuppressed samples.") },
        { label: t("CV < 1000", "VL < 1000"), color: "#ef5350", description: t("Amostras suprimidas.", "Suppressed samples.") },
      ]}
      reading={[
        t("CV > 1000 e CV < 1000 empilhados por local.", "VL > 1000 and VL < 1000 stacked per location."),
        t("A faixa etária aparece no rodapé do cartão.", "The age group appears in the card footer."),
      ]}
      filters={[
        t("Editar filtros: nível (Província, Distrito ou Unidade Sanitária), locais e período (por omissão, últimos 12 meses).", "Edit filters: level (Province, District or Health Facility), locations and period (by default, the last 12 months)."),
        t("Alterar faixa etária: idade mínima e máxima (0 a 120 anos).", "Change age group: minimum and maximum age (0 to 120 years)."),
        t("Clique numa barra para descer de nível: província → distrito → unidade sanitária. Na unidade sanitária, os Administradores vêem a lista de pacientes.", "Click a bar to go down a level: province → district → health facility. At the health facility, Administrators see the patient list."),
      ]}
      notes={[
        t("Faixa por omissão: 15–49 anos.", "Default group: 15–49 years."),
      ]}
      endpoint={ENDPOINT}
    />
  );
}
