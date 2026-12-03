"use client";

import { useT } from "@repo/design_system/i18n/store";
import { CardDocs } from "@/components/card-docs";
import { ENDPOINT } from "./constants";

export default function Docs() {
  const t = useT();
  return (
    <CardDocs
      overview={t("Amostras testadas por laboratório, separadas por resultado de carga viral.", "Tested samples by laboratory, split by viral load result.")}
      legend={[
        { label: t("CV > 1000", "VL > 1000"), color: "#fb8c00", description: t("Amostras não suprimidas.", "Unsuppressed samples.") },
        { label: t("CV < 1000", "VL < 1000"), color: "#ef5350", description: t("Amostras suprimidas.", "Suppressed samples.") },
      ]}
      reading={[
        t("CV > 1000: não suprimida.", "VL > 1000: unsuppressed."),
        t("CV < 1000: suprimida.", "VL < 1000: suppressed."),
      ]}
      filters={[
        t("Editar período: intervalo de datas (por omissão, últimos 12 meses).", "Edit period: date range (by default, the last 12 months)."),
        t("Seleccionar laboratórios: grupos de laboratórios (sem selecção, ver nota).", "Select laboratories: laboratory groups (with no selection, see note)."),
      ]}
      notes={[
        t("Sem selecção de laboratórios: convencionais (códigos P*).", "With no laboratory selection: conventional (P* codes)."),
      ]}
      endpoint={ENDPOINT}
    />
  );
}
