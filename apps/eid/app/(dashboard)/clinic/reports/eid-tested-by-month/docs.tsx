import { useI18n } from "@repo/design_system/i18n/store";
import { CardDocs } from "@/components/card-docs";
import { labTypeLegend } from "@/lib/eid/legends";
import { ENDPOINT } from "./constants";

export default function Docs() {
  const { locale, t } = useI18n();
  return (
    <CardDocs
      overview={t("Amostras testadas por mês, separadas em convencionais e PoC.", "Tested samples by month, split into conventional and PoC.")}
      legend={labTypeLegend(locale)}
      reading={[
        t("Data de referência: data de análise. Contam-se todas as amostras com data de análise no período, incluindo as rejeitadas.", "Reference date: analysis date. All samples with an analysis date in the period are counted, including rejected ones."),
        t("A separação usa apenas IsPoc: Convencional = IsPoc No; PoC = IsPoc Yes. As barras são agrupadas, não empilhadas.", "The split uses IsPoc only: Conventional = IsPoc No; PoC = IsPoc Yes. The bars are grouped, not stacked."),
        t("Positivas e Negativas não são desenhadas: constam apenas do Excel exportado.", "Positive and Negative are not plotted: they appear only in the exported Excel."),
        t("Positivas e Negativas contam o resultado final (FinalResult); indeterminados e pendentes não entram em nenhuma das duas, por isso Positivas + Negativas pode ser inferior a Testadas.", "Positive and Negative count the final result (FinalResult); indeterminate and pending samples are in neither, so Positive + Negative can be lower than Tested."),
      ]}
      filters={[
        t("Editar período: intervalo de datas (por omissão, últimos 12 meses).", "Edit period: date range (default: last 12 months)."),
      ]}
      endpoint={ENDPOINT}
    />
  );
}
