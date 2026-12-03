import { useI18n } from "@repo/design_system/i18n/store";
import { CardDocs } from "@/components/card-docs";
import { tatBracketLegend } from "@/lib/eid/legends";
import { labelIn, TAT_SEGMENTS } from "@/lib/eid/series";
import { ENDPOINT } from "./constants";

export default function Docs() {
  const { locale, t } = useI18n();
  return (
    <CardDocs
      overview={t("Número de amostras convencionais de diagnóstico precoce infantil (EID) por intervalo de dias de uma etapa do circuito, por província, com descida até à unidade sanitária.", "Number of conventional early infant diagnosis (EID) samples by day range of one stage of the circuit, by province, with drill-down to the health facility.")}
      legend={tatBracketLegend(locale)}
      reading={[
        t("Data de referência: data de análise. Cada barra empilha o número de amostras por intervalo de dias da etapa escolhida: <7, 7-15, 16-21, >21 e Sem datas (limites inclusivos).", "Reference date: analysis date. Each bar stacks the number of samples by day range of the chosen stage: <7, 7-15, 16-21, >21 and No dates (inclusive limits)."),
        t("Sem datas: amostras em que falta a data de início ou de fim da etapa escolhida.", "No dates: samples missing the start or end date of the chosen stage."),
        t("Clique numa barra para descer: província → distrito → unidade sanitária. No último nível, a lista de pacientes está disponível apenas para Administradores: são as amostras convencionais analisadas nessa unidade sanitária no período, sem se limitar às que passam os filtros de qualidade do tempo de resposta.", "Click a bar to drill down: province → district → health facility. At the last level, the patient list is available to Administrators only: it holds the conventional samples analysed at that health facility in the period, not only those that pass the turnaround time quality filters."),
        t("O subtítulo mostra o caminho percorrido (por exemplo, Gaza → Chókwè).", "The subtitle shows the path taken (for example, Gaza → Chókwè)."),
        t("As amostras sem província, distrito ou unidade sanitária registados não são contadas em nenhum nível.", "Samples with no recorded province, district or health facility are not counted at any level."),
        `${t("As seis etapas", "The six stages")}: ${TAT_SEGMENTS.map((s) => labelIn(s, locale)).join("; ")}.`,
      ]}
      filters={[
        t("Editar período: intervalo de datas (por omissão, últimos 12 meses).", "Edit period: date range (default: last 12 months)."),
        t("Segmento: escolhe a etapa (por omissão, a primeira: Colheita na US a Recepção no Hub). O título indica a etapa. Reiniciar o relatório volta a esta etapa e ao nível das províncias.", "Segment: chooses the stage (default: the first, HF Collection to Hub Reception). The title shows the stage. Reset the report returns to this stage and to the province level.")
      ]}
      notes={[
        t("Só entram amostras convencionais (IsPoc = No), sem filtro de tipo de laboratório. Datas: as do Hub têm de ser anteriores às do laboratório; o laboratório não pode ser PBC; o registo à análise demora no máximo 30 dias.", "Only conventional samples (IsPoc = No) are included, with no laboratory type filter. Dates: the Hub dates must be earlier than the laboratory dates; the laboratory cannot be PBC; registration to analysis takes at most 30 days."),
        t("Ao contrário do cartão de tempo médio, não se exige que o registo no Hub à recepção no laboratório e a colheita ao registo no Hub sejam não negativos.", "Unlike the average time card, Hub registration to laboratory reception and collection to Hub registration are not required to be non-negative."),
      ]}
      endpoint={ENDPOINT}
    />
  );
}
