import { CardDocs } from "@/components/card-docs";
import { equipmentLegend } from "@/lib/eid/legends";
import { useI18n } from "@repo/design_system/i18n/store";
import { ENDPOINT } from "./constants";

export default function Docs() {
  const { locale, t } = useI18n();
  return (
    <CardDocs
      overview={t(
        "Número de amostras de diagnóstico precoce infantil (EID) testadas em cada mês, por grupo de equipamento de análise.",
        "Number of early infant diagnosis (EID) samples tested each month, by analyser group.",
      )}
      legend={equipmentLegend(locale)}
      reading={[
        t("Cada barra empilha os sete grupos de equipamento do mês.", "Each bar stacks the month's seven equipment groups."),
        t(
          "O ficheiro Excel inclui a linha Testadas, com o total de amostras testadas do mês.",
          "The Excel file includes the Tested row, with the month's total of tested samples.",
        ),
        t("Os meses são os da data de análise da amostra.", "The months are those of the sample's analysis date."),
        t("Os códigos de equipamento são comparados sem espaços à volta.", "Equipment codes are compared without surrounding spaces."),
        t(
          "Testadas conta todas as amostras do mês, incluindo as sem código de equipamento (nulo): essas não pertencem a nenhum grupo, por isso Testadas pode ser maior do que a soma dos grupos.",
          "Tested counts all samples of the month, including those without an equipment code (null): these belong to no group, so Tested can be larger than the sum of the groups.",
        ),
      ]}
      filters={[
        t(
          "Editar período: intervalo de datas, aplicado à data de análise (por omissão, últimos 12 meses).",
          "Edit period: date range, applied to the analysis date (default: last 12 months).",
        ),
      ]}
      notes={[
        t("Só entram resultados finais de amostras convencionais (não PoC).", "Only final results of conventional (non-PoC) samples are included."),
        t("Os laboratórios não são excluídos.", "No laboratories are excluded."),
        t(
          "Os códigos C680A, M200C, PNTHC e ALNTB, que as listas antigas omitiam, estão incluídos nos seus grupos.",
          "The codes C680A, M200C, PNTHC and ALNTB, which the old lists left out, are included in their groups.",
        ),
      ]}
      endpoint={ENDPOINT}
    />
  );
}
