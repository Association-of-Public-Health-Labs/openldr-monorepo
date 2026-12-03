import { CardDocs } from "@/components/card-docs";
import { tatBracketLegend } from "@/lib/eid/legends";
import { labelIn, TAT_SEGMENTS } from "@/lib/eid/series";
import { useI18n } from "@repo/design_system/i18n/store";
import { ENDPOINT } from "./constants";

export default function Docs() {
  const { locale, t } = useI18n();
  const segments = TAT_SEGMENTS.map((s) => labelIn(s, locale)).join("; ");
  return (
    <CardDocs
      overview={t(
        "Número de amostras de diagnóstico precoce infantil (EID) por intervalo de dias de uma etapa do circuito, por mês de análise. O título mostra a etapa escolhida (TRL - etapa).",
        "Number of early infant diagnosis (EID) samples by day range for one stage of the sample circuit, by analysis month. The title shows the chosen stage (TAT - stage).",
      )}
      legend={tatBracketLegend(locale)}
      reading={[
        t(
          `Cada barra empilha as amostras do mês por intervalo de dias: <7, 7-15, 16-21, >21 e Sem datas (limites inclusivos).`,
          "Each bar stacks the month's samples by day range: <7, 7-15, 16-21, >21 and No dates (inclusive limits).",
        ),
        t(
          "Sem datas: amostras em que falta a data de início ou de fim da etapa escolhida.",
          "No dates: samples missing the start or end date of the chosen stage.",
        ),
        t(
          `As seis etapas, pela cadeia de datas colheita, recepção no Hub, registo no Hub, recepção no laboratório, registo no laboratório, análise, validação: ${segments}.`,
          `The six stages, along the date chain collection, Hub reception, Hub registration, laboratory reception, laboratory registration, analysis, validation: ${segments}.`,
        ),
        t("Os meses são os da data de análise da amostra.", "The months are those of the sample's analysis date."),
      ]}
      filters={[
        t(
          "Editar período: intervalo de datas, aplicado à data de análise (por omissão, últimos 12 meses).",
          "Edit period: date range, applied to the analysis date (default: last 12 months).",
        ),
        t(
          "Segmento: escolhe a etapa (por omissão, a primeira: Colheita na US a Recepção no Hub). Reiniciar o relatório volta a esta etapa.",
          "Segment: chooses the stage (default: the first, HF Collection to Hub Reception). Reset the report returns to this stage.",
        ),
      ]}
      notes={[
        t("Só entram amostras convencionais (não PoC).", "Only conventional (non-PoC) samples are included."),
        t(
          "Só entram amostras com data de recepção no laboratório igual ou posterior à de colheita.",
          "Only samples with a laboratory reception date on or after the collection date are included.",
        ),
        t(
          "As datas do Hub têm de ser anteriores às do laboratório e o registo no Hub anterior à recepção no laboratório. Ao contrário do cartão de tempo médio, não se exige a recepção no Hub anterior ao registo no laboratório.",
          "Hub dates must precede laboratory dates, and Hub registration must precede laboratory reception. Unlike the average-time card, Hub reception is not required to precede laboratory registration.",
        ),
      ]}
      endpoint={ENDPOINT}
    />
  );
}
