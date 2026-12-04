import { useI18n } from "@repo/design_system/i18n/store";
import { CardDocs } from "@/components/card-docs";
import { tatSegmentLegend } from "@/lib/eid/legends";
import { ENDPOINT } from "./constants";

export default function Docs() {
  const { locale, t } = useI18n();
  return (
    <CardDocs
      overview={t("Tempo médio de resposta, em dias, de cada etapa do circuito das amostras convencionais de diagnóstico precoce infantil (EID), por província, com descida até à unidade sanitária.", "Average turnaround time, in days, of each stage of the circuit of conventional early infant diagnosis (EID) samples, by province, with drill-down to the health facility.")}
      legend={tatSegmentLegend(locale)}
      reading={[
        t("Data de referência: data de análise. Cada barra empilha o tempo médio, em dias, de cada uma das seis etapas do circuito, pela ordem da cadeia de datas.", "Reference date: analysis date. Each bar stacks the average time, in days, of each of the six stages of the circuit, in the order of the date chain."),
        t("Clique numa barra para descer: província → distrito → unidade sanitária. No último nível, a lista de pacientes está disponível apenas para Administradores: são as amostras convencionais analisadas nessa unidade sanitária no período, sem se limitar às que passam os filtros de qualidade do tempo de resposta.", "Click a bar to drill down: province → district → health facility. At the last level, the patient list is available to Administrators only: it holds the conventional samples analysed at that health facility in the period, not only those that pass the turnaround time quality filters."),
        t("O subtítulo mostra o caminho percorrido (por exemplo, Gaza → Chókwè).", "The subtitle shows the path taken (for example, Gaza → Chókwè)."),
        t("As amostras sem província, distrito ou unidade sanitária registados não são contadas em nenhum nível. A média da província é calculada sobre todas as suas amostras, por isso não é igual à média simples das médias dos distritos.", "Samples with no recorded province, district or health facility are not counted at any level. The province average is computed over all its samples, so it is not the simple mean of the district averages."),
      ]}
      filters={[
        t("Editar período: intervalo de datas (por omissão, últimos 12 meses).", "Edit period: date range (default: last 12 months)."),
        t("Reiniciar o relatório volta ao nível das províncias.", "Reset the report returns to the province level.")
      ]}
      notes={[
        t("Só entram amostras convencionais (IsPoc = No): os cartões de tempo de resposta não têm filtro de tipo de laboratório e não incluem amostras PoC.", "Only conventional samples (IsPoc = No) are included: the turnaround time cards have no laboratory type filter and do not include PoC samples."),
        t("Datas: as do Hub têm de ser anteriores às do laboratório; o laboratório não pode ser PBC; o registo à análise demora no máximo 30 dias; o registo no Hub à recepção no laboratório e a colheita ao registo no Hub não podem ser negativos.", "Dates: the Hub dates must be earlier than the laboratory dates; the laboratory cannot be PBC; registration to analysis takes at most 30 days; Hub registration to laboratory reception and collection to Hub registration cannot be negative."),
        t("Médias iguais a 0 dias são apresentadas como 1.", "Averages of 0 days are shown as 1."),
      ]}
      endpoint={ENDPOINT}
    />
  );
}
