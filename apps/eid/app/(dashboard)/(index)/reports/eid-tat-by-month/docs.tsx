import { CardDocs } from "@/components/card-docs";
import { tatSegmentMeanLegend } from "@/lib/eid/legends";
import { useI18n } from "@repo/design_system/i18n/store";
import { ENDPOINT } from "./constants";

export default function Docs() {
  const { locale, t } = useI18n();
  return (
    <CardDocs
      overview={t(
        "Tempo médio, em dias, de cada etapa do circuito da amostra de diagnóstico precoce infantil (EID), por mês de análise.",
        "Average time, in days, of each stage of the early infant diagnosis (EID) sample circuit, by analysis month.",
      )}
      legend={tatSegmentMeanLegend(locale)}
      reading={[
        t(
          "Cada barra empilha as seis etapas; a altura total é a soma das médias das etapas.",
          "Each bar stacks the six stages; the total height is the sum of the stage averages.",
        ),
        t(
          "As datas seguem a cadeia: colheita, recepção no Hub, registo no Hub, recepção no laboratório, registo no laboratório, análise e validação.",
          "The dates follow the chain: collection, Hub reception, Hub registration, laboratory reception, laboratory registration, analysis and validation.",
        ),
        t(
          "As médias são números inteiros (os dias são truncados) e as amostras sem datas numa etapa ficam fora da média dessa etapa. Uma etapa mostra 0 quando a média é inferior a um dia (por exemplo, recepção e registo no mesmo dia) ou quando nenhuma amostra do mês tem as datas dessa etapa.",
          "Averages are whole numbers (days are truncated) and samples missing the dates of a stage are left out of that stage's average. A stage shows 0 when the average is under one day (for example, reception and registration on the same day) or when no sample of the month has that stage's dates.",
        ),
        t("Os meses são os da data de análise da amostra.", "The months are those of the sample's analysis date."),
      ]}
      filters={[
        t(
          "Editar período: intervalo de datas, aplicado à data de análise (por omissão, últimos 12 meses).",
          "Edit period: date range, applied to the analysis date (default: last 12 months).",
        ),
      ]}
      notes={[
        t("Só entram amostras convencionais (não PoC).", "Only conventional (non-PoC) samples are included."),
        t(
          "Só entram amostras com data de recepção no laboratório igual ou posterior à de colheita.",
          "Only samples with a laboratory reception date on or after the collection date are included.",
        ),
        t(
          "As datas do Hub têm de ser anteriores às do laboratório, o registo no Hub anterior à recepção no laboratório e a recepção no Hub anterior ao registo no laboratório.",
          "Hub dates must precede laboratory dates, Hub registration must precede laboratory reception, and Hub reception must precede laboratory registration.",
        ),
        t("Sem limite de dias e sem exclusão de laboratórios.", "No day limit and no laboratories excluded."),
      ]}
      endpoint={ENDPOINT}
    />
  );
}
