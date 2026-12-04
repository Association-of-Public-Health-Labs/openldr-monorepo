import { CardDocs } from "@/components/card-docs";
import { EID_PRIMARY, RESULT_COLORS } from "@/lib/eid/series";
import { useI18n } from "@repo/design_system/i18n/store";
import { ENDPOINT } from "./constants";

export default function Docs() {
  const { t } = useI18n();
  return (
    <CardDocs
      overview={t(
        "Amostras testadas por mês e a percentagem de amostras positivas, para o diagnóstico precoce infantil (EID).",
        "Samples tested per month and the percentage of positive samples, for early infant diagnosis (EID).",
      )}
      legend={[
        {
          label: t("Testadas", "Tested"),
          color: EID_PRIMARY,
          description: t(
            "Amostras com resultado final (estado F) analisadas no mês (colunas, eixo da esquerda).",
            "Samples with a final result (status F) analysed in the month (columns, left axis).",
          ),
        },
        {
          label: t("Positividade (%)", "Positivity (%)"),
          color: RESULT_COLORS.positive,
          description: t("Linha, em percentagem (eixo da direita).", "Line, as a percentage (right axis)."),
        },
      ]}
      reading={[
        t(
          "Cada coluna é um mês de análise; a altura é o número de amostras testadas, só resultados finais (eixo da esquerda).",
          "Each column is an analysis month; its height is the number of tested samples, final results only (left axis).",
        ),
        t(
          "A linha é a positividade = positivas ÷ testadas × 100 (eixo da direita). A versão anterior do painel calculava convencionais positivas ÷ total, que é um valor diferente. Meses sem amostras testadas mostram 0%.",
          "The line is positivity = positive ÷ tested × 100 (right axis). The previous version of the dashboard computed conventional positive ÷ total, which is a different value. Months without tested samples show 0%.",
        ),
        t(
          "Testadas: amostras com resultado final. Pendentes (sem resultado final) não entram na positividade.",
          "Tested: samples with a final result. Pending samples (no final result) are not included in positivity.",
        ),
        t(
          "As positivas convencionais e as positivas PoC não somam o total de positivas: há amostras sem analisador identificado, que contam como positivas mas não em nenhum dos dois tipos.",
          "Conventional positives and PoC positives do not add up to total positives: some samples have no identified analyser, so they count as positive but under neither type.",
        ),
        t(
          "A exportação para Excel inclui as positivas convencionais e PoC, além das testadas, positivas, negativas e indeterminadas.",
          "The Excel export includes conventional and PoC positives, in addition to tested, positive, negative and indeterminate.",
        ),
      ]}
      filters={[t("Editar período: intervalo de datas (por omissão, últimos 12 meses).", "Edit period: date range (default: last 12 months).")]}
      endpoint={ENDPOINT}
    />
  );
}
