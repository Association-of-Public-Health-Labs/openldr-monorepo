"use client";

import { useT } from "@repo/design_system/i18n/store";
import type { Localized } from "@repo/design_system/i18n/locale";
import { CardDocs } from "@/components/card-docs";
import { TAT_CLASSES, TAT_NO_DATA, TARGET, TARGET_DAYS } from "@repo/design_system/lib/report/tat";

const DESCRIPTIONS: Localized[] = [
  { pt: "A maioria das amostras chegou ao laboratório em menos de 7 dias.", en: "Most samples reached the laboratory in under 7 days." },
  { pt: "A maioria chegou entre 7 e 15 dias.", en: "Most arrived in 7 to 15 days." },
  { pt: "A maioria chegou entre 16 e 21 dias: fora do alvo.", en: "Most arrived in 16 to 21 days: off target." },
  { pt: "A maioria levou mais de 21 dias: fora do alvo.", en: "Most took more than 21 days: off target." },
];

export default function Docs() {
  const t = useT();
  return (
    <CardDocs
      overview={t(
        "Tempo de transporte das amostras de carga viral, da colheita à recepção no laboratório, por província, distrito e unidade sanitária, semana a semana.",
        "Transport time of viral load samples, from collection to reception at the laboratory, by province, district and health facility, week by week.",
      )}
      legend={[
        ...TAT_CLASSES.map((c, i) => ({ label: c.label, color: c.color, description: t(DESCRIPTIONS[i]) })),
        { label: TAT_NO_DATA.label, color: TAT_NO_DATA.color, description: t("Sem amostras no período.", "No samples in the period.") },
      ]}
      reading={[
        t(
          "A cor de cada área é o intervalo em que caiu a maioria das suas amostras (num empate, o pior).",
          "The colour of each area is the interval in which most of its samples fell (in a tie, the worst).",
        ),
        t(
          `% transportadas <${TARGET_DAYS} dias: amostras com menos de 7 dias e de 7 a 15 dias, sobre o total. O alvo é ${Math.round(TARGET * 100)}%.`,
          `% transported <${TARGET_DAYS} days: samples under 7 days and from 7 to 15 days, over the total. The target is ${Math.round(TARGET * 100)}%.`,
        ),
        t("Fora do alvo: áreas cuja maioria das amostras levou mais de 15 dias.", "Off target: areas where most samples took more than 15 days."),
        t(
          "Só contam amostras com data de colheita. As que ainda não têm data de recepção no laboratório são contadas à parte (Sem data de recepção).",
          "Only samples with a collection date count. Those without a laboratory reception date yet are counted separately (No reception date).",
        ),
        t(
          "Os números são os da folha «Tempo de Transporte» do relatório semanal de CV (Colheita à Recepção no Lab), por semana de domingo a sábado.",
          "The figures are those of the “Tempo de Transporte” sheet of the weekly VL report (Collection to Reception at the Lab), by week from Sunday to Saturday.",
        ),
      ]}
      filters={[
        t(
          "Período: uma semana (domingo a sábado, como nos relatórios semanais de CV) ou um intervalo de semanas.",
          "Period: one week (Sunday to Saturday, as in the weekly VL reports) or a range of weeks.",
        ),
        t(
          "Clique numa província para ver os distritos e num distrito para ver as unidades sanitárias. O caminho no topo do mapa leva de volta.",
          "Click a province to see its districts and a district to see its health facilities. The path at the top of the map leads back.",
        ),
        t(
          "Na tabela, ordene clicando no título de uma coluna (por omissão, pior desempenho primeiro).",
          "In the table, sort by clicking a column title (by default, worst performance first).",
        ),
      ]}
      notes={[
        t(
          "Fonte: ReportData.VLTransportTATPerWeek, actualizada várias vezes por dia. A semana corrente aparece quando termina.",
          "Source: ReportData.VLTransportTATPerWeek, updated several times a day. The current week appears when it ends.",
        ),
        t(
          "Cada unidade sanitária, laboratório, tipo de teste e semana conta uma vez: cópias repetidas da mesma linha na tabela são ignoradas.",
          "Each health facility, laboratory, test type and week counts once: repeated copies of the same row in the table are ignored.",
        ),
      ]}
      endpoint={`/hiv/vl/transport/tat_by_location/ ${t("e", "and")} /hiv/vl/transport/tat_by_week/`}
    />
  );
}
