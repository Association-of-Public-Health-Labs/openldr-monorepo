"use client";

import { useT } from "@repo/design_system/i18n/store";
import { CardDocs } from "@/components/card-docs";
import { ENDPOINT } from "./constants";

export default function Docs() {
  const t = useT();
  return (
    <CardDocs
      overview={t(
        "Resumo mensal dos principais indicadores de carga viral, por mês de registo da amostra.",
        "Monthly summary of the main viral load indicators, by month of sample registration.",
      )}
      reading={[
        t("Tabela com um mês por coluna e um indicador por linha.", "Table with one month per column and one indicator per row."),
        t("Registadas: todas as amostras registadas no mês.", "Registered: all samples registered in the month."),
        t("Testadas: amostras registadas no mês que já têm data de análise.", "Tested: samples registered in the month that already have an analysis date."),
        t("CV<1000: amostras com resultado suprimido.", "VL<1000: samples with a suppressed result."),
        t("Não validadas: com resultado mas sem data de validação.", "Non-validated: with a result but no validation date."),
        t("Rejeitadas: com código de rejeição.", "Rejected: with a rejection code."),
      ]}
      filters={[
        t("Editar período: intervalo de datas (por omissão, últimos 12 meses).", "Edit period: date range (by default, the last 12 months)."),
      ]}
      endpoint={ENDPOINT}
    />
  );
}
