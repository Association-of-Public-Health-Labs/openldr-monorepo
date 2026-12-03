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
        t("Cada barra empilha os sete grupos de equipamento do mês.", "Each bar stacks the month's seven analyser groups."),
        t(
          "O ficheiro Excel inclui a linha Testadas, com o total de amostras testadas do mês. Testadas conta também as amostras sem código de equipamento (nulo), que não pertencem a nenhum grupo, por isso pode ser maior do que a soma dos grupos.",
          "The Excel file includes the Tested row, with the month's total tested samples. Tested also counts samples without an equipment code (null), which belong to no group, so it can be greater than the sum of the groups.",
        ),
        t("Os meses são os da data de análise da amostra.", "Months are those of the sample's analysis date."),
        t(
          "✱8 Os códigos de equipamento são comparados sem espaços à volta, e os códigos C680A, M200C, PNTHC e ALNTB, que o sistema anterior omitia, estão incluídos nos seus grupos; por isso os números podem ser superiores aos do sistema anterior.",
          "✱8 Equipment codes are compared without surrounding spaces, and the codes C680A, M200C, PNTHC and ALNTB, which the previous system left out, are included in their groups; so the numbers can be higher than in the previous system.",
        ),
        t(
          "O laboratório PBC não é excluído neste cartão (só o cartão por laboratório o exclui).",
          "The PBC laboratory is not excluded on this card (only the by-laboratory card excludes it).",
        ),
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
      ]}
      endpoint={ENDPOINT}
    />
  );
}
