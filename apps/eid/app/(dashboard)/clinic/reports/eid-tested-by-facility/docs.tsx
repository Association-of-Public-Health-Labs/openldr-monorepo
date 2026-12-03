import { useI18n } from "@repo/design_system/i18n/store";
import { CardDocs } from "@/components/card-docs";
import { labTypeLegend } from "@/lib/eid/legends";
import { ENDPOINT } from "./constants";

export default function Docs() {
  const { locale, t } = useI18n();
  return (
    <CardDocs
      overview={t("Amostras testadas por província, separadas em convencionais e PoC, com descida até à unidade sanitária.", "Tested samples by province, split into conventional and PoC, with drill-down to the health facility.")}
      legend={labTypeLegend(locale)}
      reading={[
        t("Data de referência: data de análise. Contam-se todas as amostras com data de análise no período, incluindo as rejeitadas.", "Reference date: analysis date. All samples with an analysis date in the period are counted, including rejected ones."),
        t("A separação usa apenas IsPoc: Convencional = IsPoc No; PoC = IsPoc Yes. As barras são agrupadas, não empilhadas.", "The split uses IsPoc only: Conventional = IsPoc No; PoC = IsPoc Yes. The bars are grouped, not stacked."),
        t("Positivas e Negativas não são desenhadas: constam apenas do Excel exportado.", "Positive and Negative are not plotted: they appear only in the exported Excel."),
        t("Positivas e Negativas contam o resultado final (FinalResult); indeterminados e pendentes não entram em nenhuma das duas, por isso Positivas + Negativas pode ser inferior a Testadas.", "Positive and Negative count the final result (FinalResult); indeterminate and pending samples are in neither, so Positive + Negative can be lower than Tested."),
        t("Clique numa barra para descer: província → distrito → unidade sanitária. No último nível, a lista de pacientes está disponível apenas para Administradores.", "Click a bar to drill down: province → district → health facility. At the last level, the patient list is available to Administrators only."),
        t("O subtítulo mostra o caminho percorrido (por exemplo, Gaza → Chókwè).", "The subtitle shows the path taken (for example, Gaza → Chókwè)."),
        t("As amostras sem província, distrito ou unidade sanitária registados não são contadas em nenhum nível.", "Samples with no recorded province, district or health facility are not counted at any level."),
      ]}
      filters={[
        t("Editar período: intervalo de datas (por omissão, últimos 12 meses).", "Edit period: date range (default: last 12 months)."),
        t("Reiniciar o relatório volta ao nível das províncias.", "Reset the report returns to the province level."),
      ]}
      endpoint={ENDPOINT}
    />
  );
}
