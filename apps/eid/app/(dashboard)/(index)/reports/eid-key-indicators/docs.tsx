import { CardDocs } from "@/components/card-docs";
import { useI18n } from "@repo/design_system/i18n/store";
import { ENDPOINT } from "./constants";

export default function Docs() {
  const { t } = useI18n();
  return (
    <CardDocs
      overview={t(
        "Resumo mensal dos principais indicadores das amostras de diagnóstico precoce infantil (EID), agrupadas pelo mês de registo.",
        "Monthly summary of the key indicators of early infant diagnosis (EID) samples, grouped by registration month.",
      )}
      reading={[
        t("Tabela com um mês por coluna e um indicador por linha.", "Table with one month per column and one indicator per row."),
        t("Registadas: todas as amostras registadas no mês.", "Registered: all samples registered in the month."),
        t("Testadas: amostras registadas no mês com data de análise.", "Tested: samples registered in the month with an analysis date."),
        t("Rejeitadas: amostras com código de rejeição ou com descrição de rejeição.", "Rejected: samples with a rejection code or a rejection description."),
        t("Pendentes: amostras sem resultado final (FinalResult).", "Pending: samples without a final result (FinalResult)."),
        t(
          "Convencional e PoC (✱6): PoC é uma amostra marcada como PoC (IsPoc = Yes) ou analisada num equipamento PIMA/MPIMA; Convencional é IsPoc = No e não analisada em PIMA/MPIMA. Uma amostra convencional sem código de equipamento fica fora de Convencional. Isto substitui a antiga separação pelo prefixo do RequestID.",
          "Conventional and PoC (✱6): PoC is a sample flagged as PoC (IsPoc = Yes) or analysed on a PIMA/MPIMA analyser; Conventional is IsPoc = No and not analysed on PIMA/MPIMA. A conventional sample without an equipment code is left out of Conventional. This replaces the old split by RequestID prefix.",
        ),
        t(
          "A exportação para Excel indica no subtítulo o separador (Todos, Convencional ou PoC) das linhas exportadas.",
          "The Excel export states in its subtitle the tab (All, Conventional or PoC) of the exported rows.",
        ),
      ]}
      filters={[
        t("Editar período: intervalo de datas (por omissão, últimos 12 meses).", "Edit period: date range (default: last 12 months)."),
        t(
          "Todos / Convencional / PoC: escolhe o tipo de laboratório (por omissão, Todos: todas as amostras, incluindo as que não são nem convencionais nem PoC).",
          "All / Conventional / PoC: chooses the laboratory type (default: All, every sample, including those that are neither conventional nor PoC).",
        ),
      ]}
      endpoint={ENDPOINT}
    />
  );
}
