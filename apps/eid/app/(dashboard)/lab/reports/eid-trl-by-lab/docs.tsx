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
        "Número de amostras de diagnóstico precoce infantil (EID) convencionais por intervalo de dias de uma etapa do circuito, por laboratório. O título mostra a etapa escolhida (TRL - etapa).",
        "Number of conventional early infant diagnosis (EID) samples by day bracket of one stage of the sample's journey, by laboratory. The title shows the chosen stage (TAT - stage).",
      )}
      legend={tatBracketLegend(locale)}
      reading={[
        t(
          "Cada barra é um laboratório e empilha as suas amostras por intervalo de dias: <7, 7-15, 16-21, >21 e Sem datas (limites inclusivos).",
          "Each bar is a laboratory and stacks its samples by day bracket: <7, 7-15, 16-21, >21 and No dates (inclusive limits).",
        ),
        t(
          "Sem datas: amostras em que falta a data de início ou de fim da etapa escolhida.",
          "No dates: samples missing the start or end date of the chosen stage.",
        ),
        t(
          `As seis etapas, pela cadeia de datas colheita, recepção no Hub, registo no Hub, recepção no laboratório, registo no laboratório, análise, validação: ${segments}.`,
          `The six stages, following the chain of dates collection, Hub reception, Hub registration, laboratory reception, laboratory registration, analysis, validation: ${segments}.`,
        ),
        t(
          "Este cartão não tem descida por província, distrito ou unidade sanitária.",
          "This card has no drill-down by province, district or health facility.",
        ),
      ]}
      filters={[
        t("Editar período: intervalo de datas (por omissão, últimos 12 meses).", "Edit period: date range (default: last 12 months)."),
        t("Seleccionar laboratórios: laboratórios convencionais.", "Select laboratories: conventional laboratories."),
        t(
          "Segmento: escolhe a etapa (por omissão, a primeira: Colheita na US a Recepção no Hub). Reiniciar o relatório volta a esta etapa e limpa a selecção de laboratórios.",
          "Segment: chooses the stage (default: the first, HF Collection to Hub Reception). Resetting the report returns to this stage and clears the laboratory selection.",
        ),
      ]}
      notes={[
        t(
          "Só entram amostras não PoC (IsPoc = No), com o nome do laboratório de análise preenchido. Ao contrário do cartão de tempo médio, não se excluem as rejeitadas nem se aplica a regra completa de laboratório convencional.",
          "Only non-PoC samples (IsPoc = No) with the testing laboratory's name filled in are included. Unlike the average-time card, rejected samples are not excluded and the full conventional laboratory rule is not applied.",
        ),
        t(
          "Datas: as do Hub têm de ser anteriores às do laboratório; o registo à análise demora no máximo 30 dias; o registo no Hub à recepção no laboratório e a colheita ao registo no Hub não podem ser negativos (sem limite de 90 dias).",
          "Dates: Hub dates must precede laboratory dates; registration to analysis takes at most 30 days; Hub registration to laboratory reception and collection to Hub registration cannot be negative (no 90-day limit).",
        ),
        t("Os laboratórios PBC e UEM ficam excluídos.", "The PBC and UEM laboratories are excluded."),
      ]}
      endpoint={ENDPOINT}
    />
  );
}
