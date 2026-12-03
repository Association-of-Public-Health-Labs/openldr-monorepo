import { useI18n } from "@repo/design_system/i18n/store";
import { CardDocs } from "@/components/card-docs";
import { tatSegmentLegend } from "@/lib/eid/legends";
import { ENDPOINT } from "./constants";

export default function Docs() {
  const { locale, t } = useI18n();
  return (
    <CardDocs
      overview={t("Tempo médio de resposta, em dias, de cada etapa do circuito das amostras convencionais de diagnóstico precoce infantil (EID), por mês.", "Average turnaround time, in days, of each stage of the circuit of conventional early infant diagnosis (EID) samples, by month.")}
      legend={tatSegmentLegend(locale)}
      reading={[
        t("Data de referência: data de análise. Cada barra empilha o tempo médio, em dias, de cada uma das seis etapas do circuito, pela ordem da cadeia de datas.", "Reference date: analysis date. Each bar stacks the average time, in days, of each of the six stages of the circuit, in the order of the date chain."),
        t("Este cartão não tem descida de nível.", "This card has no drill-down.")
      ]}
      filters={[
        t("Editar período: intervalo de datas (por omissão, últimos 12 meses).", "Edit period: date range (default: last 12 months).")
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
