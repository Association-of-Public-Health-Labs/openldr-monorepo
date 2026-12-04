import { CardDocs } from "@/components/card-docs";
import { equipmentLegend } from "@/lib/eid/legends";
import { useI18n } from "@repo/design_system/i18n/store";
import { ENDPOINT } from "./constants";

export default function Docs() {
  const { locale, t } = useI18n();
  return (
    <CardDocs
      overview={t(
        "Número de amostras de diagnóstico precoce infantil (EID) testadas em cada laboratório, por grupo de equipamento de análise.",
        "Number of early infant diagnosis (EID) samples tested in each laboratory, by analyser group.",
      )}
      legend={equipmentLegend(locale)}
      reading={[
        t(
          "Cada barra empilha os sete grupos de equipamento do laboratório que analisou a amostra.",
          "Each bar stacks the seven analyser groups of the laboratory that analysed the sample.",
        ),
        t(
          "O ficheiro Excel inclui a linha Testadas, com o total de amostras testadas do laboratório. Testadas conta também as amostras sem código de equipamento (nulo), por isso pode ser maior do que a soma dos grupos.",
          "The Excel file includes the Tested row, with the laboratory's total tested samples. Tested also counts samples without an equipment code (null), so it can be greater than the sum of the groups.",
        ),
        t(
          "✱8 Os códigos de equipamento são comparados sem espaços à volta, e os códigos C680A, M200C, PNTHC e ALNTB, que o sistema anterior omitia, estão incluídos nos seus grupos; por isso os números podem ser superiores aos do sistema anterior.",
          "✱8 Equipment codes are compared without surrounding spaces, and the codes C680A, M200C, PNTHC and ALNTB, which the previous system left out, are included in their groups; so the numbers can be higher than in the previous system.",
        ),
        t("Este cartão não tem descida de nível.", "This card has no drill-down."),
      ]}
      filters={[
        t(
          "Editar período: intervalo de datas, aplicado à data de análise (por omissão, últimos 12 meses).",
          "Edit period: date range, applied to the analysis date (default: last 12 months).",
        ),
        t(
          "Seleccionar laboratórios: laboratórios convencionais; filtra pelo laboratório que analisou a amostra.",
          "Select laboratories: conventional laboratories; filters by the laboratory that analysed the sample.",
        ),
      ]}
      notes={[
        t(
          "Só entram resultados finais de amostras convencionais (IsPoc = No).",
          "Only final results of conventional samples (IsPoc = No) are included.",
        ),
        t(
          "O laboratório PBC fica excluído, o que também retira as amostras sem código de laboratório. Esta exclusão aplica-se apenas a este cartão: o cartão por mês não a tem.",
          "The PBC laboratory is excluded, which also removes samples without a laboratory code. This exclusion applies only to this card: the by-month card does not have it.",
        ),
      ]}
      endpoint={ENDPOINT}
    />
  );
}
