"use client";

import { useT } from "@repo/design_system/i18n/store";
import { CardDocs } from "@/components/card-docs";
import { ENDPOINT } from "./constants";

export default function Docs() {
  const t = useT();
  return (
    <CardDocs
      overview={t("Amostras rejeitadas por mês de registo.", "Rejected samples by month of registration.")}
      legend={[
        { label: t("Amostras Rejeitadas", "Rejected Samples"), color: "#fb8c00", description: t("Amostras com código de rejeição.", "Samples with a rejection code.") },
      ]}
      reading={[
        t("Uma barra por mês.", "One bar per month."),
      ]}
      filters={[
        t("Editar período: intervalo de datas (por omissão, últimos 12 meses).", "Edit period: date range (by default, the last 12 months)."),
        t("Seleccionar laboratórios: grupos de laboratórios (sem selecção, ver nota).", "Select laboratories: laboratory groups (with no selection, see note)."),
      ]}
      notes={[
        t("Período pela data de registo, ambos os dias incluídos.", "Period by registration date, both days included."),
        t("Rejeitada = código de rejeição LIMS ou HIVVL.", "Rejected = LIMS or HIVVL rejection code."),
        t("Sem selecção de laboratórios: todos os laboratórios.", "With no laboratory selection: all laboratories."),
      ]}
      endpoint={ENDPOINT}
    />
  );
}
