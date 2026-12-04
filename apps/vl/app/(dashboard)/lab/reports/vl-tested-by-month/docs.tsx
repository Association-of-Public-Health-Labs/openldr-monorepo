"use client";

import { useT } from "@repo/design_system/i18n/store";
import { CardDocs } from "@/components/card-docs";
import { ENDPOINT } from "./constants";

export default function Docs() {
  const t = useT();
  return (
    <CardDocs
      overview={t("Amostras testadas por mês de análise, separadas por resultado.", "Tested samples by month of analysis, split by result.")}
      legend={[
        { label: t("CV > 1000", "VL > 1000"), color: "#fb8c00", description: t("Amostras não suprimidas.", "Unsuppressed samples.") },
        { label: t("CV < 1000", "VL < 1000"), color: "#ef5350", description: t("Amostras suprimidas.", "Suppressed samples.") },
      ]}
      reading={[
        t("CV > 1000 e CV < 1000 empilhados por mês.", "VL > 1000 and VL < 1000 stacked per month."),
      ]}
      filters={[
        t("Editar período: intervalo de datas (por omissão, últimos 12 meses).", "Edit period: date range (by default, the last 12 months)."),
        t("Seleccionar laboratórios: grupos de laboratórios (sem selecção, ver nota).", "Select laboratories: laboratory groups (with no selection, see note)."),
      ]}
      notes={[
        t("Sem selecção de laboratórios: todos.", "With no laboratory selection: all."),
      ]}
      endpoint={ENDPOINT}
    />
  );
}
