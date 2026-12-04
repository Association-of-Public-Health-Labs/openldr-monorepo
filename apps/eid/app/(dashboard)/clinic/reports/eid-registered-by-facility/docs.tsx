import { useI18n } from "@repo/design_system/i18n/store";
import { CardDocs } from "@/components/card-docs";
import { labTypeLegend } from "@/lib/eid/legends";
import { ENDPOINT } from "./constants";

export default function Docs() {
  const { locale, t } = useI18n();
  return (
    <CardDocs
      overview={t("Amostras registadas por província, separadas em convencionais e PoC, com descida até à unidade sanitária.", "Registered samples by province, split into conventional and PoC, with drill-down to the health facility.")}
      legend={labTypeLegend(locale)}
      reading={[
        t("Data de referência: data de registo da amostra. Contam-se todas as amostras registadas, incluindo as rejeitadas.", "Reference date: sample registration date. All registered samples are counted, including rejected ones."),
        t("A separação usa apenas IsPoc: Convencional = IsPoc No; PoC = IsPoc Yes. As barras são agrupadas, não empilhadas.", "The split uses IsPoc only: Conventional = IsPoc No; PoC = IsPoc Yes. The bars are grouped, not stacked."),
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
