import { CardDocs } from "@/components/card-docs";
import type { Localized } from "@repo/design_system/i18n/locale";
import { useI18n } from "@repo/design_system/i18n/store";
import { TAT_CLASSES, TAT_NO_DATA, TARGET, TARGET_DAYS, tatLabel } from "@repo/design_system/lib/report/tat";

const DESCRIPTIONS: Localized[] = [
  { pt: "A maioria das amostras chegou ao laboratório em menos de 7 dias.", en: "Most samples reached the laboratory in less than 7 days." },
  { pt: "A maioria chegou entre 7 e 15 dias.", en: "Most arrived within 7 to 15 days." },
  { pt: "A maioria chegou entre 16 e 21 dias: fora do alvo.", en: "Most arrived within 16 to 21 days: off target." },
  { pt: "A maioria levou mais de 21 dias: fora do alvo.", en: "Most took more than 21 days: off target." },
];

export default function Docs() {
  const { locale, t } = useI18n();
  return (
    <CardDocs
      overview={t(
        "Tempo de transporte das amostras de diagnóstico precoce infantil, da colheita à recepção no laboratório, por província, distrito e unidade sanitária, semana a semana. Cobre só os laboratórios convencionais.",
        "Transport time of early infant diagnosis samples, from collection to reception at the laboratory, by province, district and health facility, week by week. Covers conventional laboratories only.",
      )}
      legend={[
        ...TAT_CLASSES.map((c, i) => ({ label: tatLabel(c, locale), color: c.color, description: t(DESCRIPTIONS[i]) })),
        { label: tatLabel(TAT_NO_DATA, locale), color: TAT_NO_DATA.color, description: t("Sem amostras no período.", "No samples in the period.") },
      ]}
      reading={[
        t(
          "A cor de cada área é o intervalo em que caiu a maioria das suas amostras (num empate, o pior).",
          "Each area's colour is the bracket where most of its samples fell (on a tie, the worst).",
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
      ]}
      filters={[
        t("Período: uma semana (domingo a sábado) ou um intervalo de semanas.", "Period: one week (Sunday to Saturday) or a range of weeks."),
        t(
          "Clique numa província para ver os distritos e num distrito para ver as unidades sanitárias. O caminho no topo do mapa leva de volta.",
          "Click a province to see its districts, and a district to see its health facilities. The path at the top of the map takes you back.",
        ),
        t(
          "Na tabela, ordene clicando no título de uma coluna (por omissão, pior desempenho primeiro).",
          "In the table, sort by clicking a column header (default: worst performance first).",
        ),
      ]}
      notes={[
        t(
          "Só laboratórios convencionais: todos os pedidos enviam type_of_test=Convencional (as amostras de point-of-care não entram).",
          "Conventional laboratories only: every request sends type_of_test=Convencional (point-of-care samples are not included).",
        ),
        t(
          "O botão Relatórios semanais (Excel) lista os relatórios semanais em Excel, agrupados por mês e semana, para descarregar.",
          "The Weekly reports (Excel) button lists the weekly Excel reports, grouped by month and week, for download.",
        ),
        t(
          "Fonte: ReportData.EIDTransportTATPerWeek, actualizada várias vezes por dia. A semana corrente aparece quando termina.",
          "Source: ReportData.EIDTransportTATPerWeek, updated several times a day. The current week appears once it ends.",
        ),
      ]}
      endpoint={t(
        "/hiv/eid/transport/tat_by_location/ e /hiv/eid/transport/tat_by_week/",
        "/hiv/eid/transport/tat_by_location/ and /hiv/eid/transport/tat_by_week/",
      )}
    />
  );
}
