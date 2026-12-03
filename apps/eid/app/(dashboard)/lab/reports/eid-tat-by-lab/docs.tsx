import { CardDocs } from "@/components/card-docs";
import { labelIn, TAT_SEGMENTS } from "@/lib/eid/series";
import { useI18n } from "@repo/design_system/i18n/store";
import { ENDPOINT } from "./constants";

export default function Docs() {
  const { locale, t } = useI18n();
  return (
    <CardDocs
      overview={t(
        "Tempo médio de resposta, em dias, das amostras de diagnóstico precoce infantil (EID) convencionais, por laboratório. Cada barra empilha as seis etapas do circuito.",
        "Average turnaround time, in days, of conventional early infant diagnosis (EID) samples, by laboratory. Each bar stacks the six stages of the sample's journey.",
      )}
      legend={TAT_SEGMENTS.map((s) => ({
        label: labelIn(s, locale),
        color: s.color,
        description: t("Média de dias desta etapa (inteiro, truncado).", "Average days of this stage (whole number, truncated)."),
      }))}
      reading={[
        t(
          "Cada etapa é a média de dias entre duas datas consecutivas da cadeia: colheita, recepção no Hub, registo no Hub, recepção no laboratório, registo no laboratório, análise, validação.",
          "Each stage is the average number of days between two consecutive dates of the chain: collection, Hub reception, Hub registration, laboratory reception, laboratory registration, analysis, validation.",
        ),
        t(
          "Uma média de 0 dias aparece como 1 dia (✱), como no sistema anterior.",
          "An average of 0 days is shown as 1 day (✱), as in the previous system.",
        ),
        t(
          "Clique numa barra para descer um nível: laboratório → província → distrito → unidade sanitária. A unidade sanitária é o último nível.",
          "Click a bar to drill down one level: laboratory → province → district → health facility. The health facility is the last level.",
        ),
        t(
          "O subtítulo mostra o caminho percorrido (por exemplo, Lab X → Gaza → Chókwè).",
          "The subtitle shows the path taken (for example, Lab X → Gaza → Chókwè).",
        ),
        t(
          "Reiniciar o relatório volta ao primeiro nível e limpa a selecção de laboratórios.",
          "Resetting the report returns to the first level and clears the laboratory selection.",
        ),
        t(
          "No Excel, abaixo do nível de laboratório, as colunas Província e Distrito acompanham cada linha.",
          "In the Excel file, below the laboratory level, the Province and District columns accompany each row.",
        ),
      ]}
      filters={[
        t("Editar período: intervalo de datas (por omissão, últimos 12 meses).", "Edit period: date range (default: last 12 months)."),
        t(
          "Seleccionar laboratórios: laboratórios convencionais. A descida mantém-se dentro dos laboratórios escolhidos.",
          "Select laboratories: conventional laboratories. The drill-down stays within the chosen laboratories.",
        ),
      ]}
      notes={[
        t(
          "Só entram amostras convencionais e não rejeitadas (sem código de rejeição), com o nome do laboratório de análise preenchido. Este cartão não tem filtro de tipo de laboratório.",
          "Only conventional, non-rejected samples (no rejection code) with the testing laboratory's name filled in are included. This card has no laboratory type filter.",
        ),
        t(
          "Datas: as do Hub têm de ser anteriores às do laboratório; o registo no Hub à recepção no laboratório demora entre 0 e 90 dias; o registo à análise demora no máximo 30 dias; a colheita ao registo no Hub não pode ser negativa.",
          "Dates: Hub dates must precede laboratory dates; Hub registration to laboratory reception takes between 0 and 90 days; registration to analysis takes at most 30 days; collection to Hub registration cannot be negative.",
        ),
        t("Os laboratórios PBC e PEM ficam excluídos.", "The PBC and PEM laboratories are excluded."),
      ]}
      endpoint={ENDPOINT}
    />
  );
}
