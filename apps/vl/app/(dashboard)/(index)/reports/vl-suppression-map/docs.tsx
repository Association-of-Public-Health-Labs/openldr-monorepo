"use client";

import { useI18n } from "@repo/design_system/i18n/store";
import type { Localized } from "@repo/design_system/i18n/locale";
import { CardDocs } from "@/components/card-docs";
import { bandLabel, SUPPRESSION_BANDS } from "@/lib/vl/suppression";
import { ENDPOINT, FACILITY_ENDPOINT } from "./constants";

const BAND_DESCRIPTIONS: Record<string, Localized> = {
  target: { pt: "Taxa de supressão de 95% ou mais.", en: "Suppression rate of 95% or more." },
  good: { pt: "Taxa de 90% a 94%.", en: "Rate from 90% to 94%." },
  mid: { pt: "Taxa de 80% a 89%.", en: "Rate from 80% to 89%." },
  low: { pt: "Taxa abaixo de 80%.", en: "Rate below 80%." },
  none: { pt: "Sem amostras com resultado.", en: "No samples with a result." },
};

export default function Docs() {
  const { locale, t } = useI18n();
  return (
    <CardDocs
      overview={t(
        "Taxa de supressão viral por província requisitante, por distrito ao clicar numa província e por unidade sanitária ao clicar num distrito, no período seleccionado.",
        "Viral suppression rate by requesting province, by district when a province is clicked and by health facility when a district is clicked, in the selected period.",
      )}
      legend={SUPPRESSION_BANDS.map((band) => ({ label: bandLabel(band, locale), color: band.color, description: t(BAND_DESCRIPTIONS[band.id]) }))}
      reading={[
        t(
          "A cor indica a faixa da taxa de supressão (suprimidas ÷ amostras com resultado): quanto mais escuro o verde, maior a supressão.",
          "The colour shows the suppression rate band (suppressed ÷ samples with a result): the darker the green, the higher the suppression.",
        ),
        t(
          "Passe o cursor sobre uma província ou distrito para ver a taxa, as amostras testadas e os motivos de teste.",
          "Hover over a province or district to see the rate, the tested samples and the test reasons.",
        ),
        t(
          "Na tabela de um distrito, cada linha é uma unidade sanitária requisitante: amostras testadas, amostras com menos de 1000 cópias/ml e a taxa de supressão (com a mesma fórmula do mapa). A última linha soma o distrito.",
          "In a district's table, each row is a requesting health facility: tested samples, samples under 1000 copies/ml and the suppression rate (with the same formula as the map). The last row adds up the district.",
        ),
        t(
          "Amostras sem província ou distrito requisitante não aparecem no mapa. A exportação Excel exporta o nível visível, incluindo a tabela de unidades sanitárias.",
          "Samples without a requesting province or district do not appear on the map. The Excel export exports the visible level, including the health facility table.",
        ),
      ]}
      filters={[
        t("Editar período: intervalo de datas (por omissão, últimos 12 meses).", "Edit period: date range (by default, the last 12 months)."),
        t(
          "Clique numa província para ver os seus distritos e num distrito para ver as suas unidades sanitárias.",
          "Click a province to see its districts and a district to see its health facilities.",
        ),
        t(
          "Na tabela, ordene clicando no título de uma coluna e procure uma unidade pelo nome.",
          "In the table, sort by clicking a column title and search for a facility by name.",
        ),
        t(
          "No topo, o botão de voltar e os nomes do caminho (Moçambique • Província • Distrito) levam ao nível anterior; Reiniciar o relatório volta ao mapa nacional.",
          "At the top, the back button and the names in the path (Mozambique • Province • District) go to the previous level; Reset report returns to the national map.",
        ),
      ]}
      endpoint={`${ENDPOINT} ${t("e", "and")} ${FACILITY_ENDPOINT}`}
    />
  );
}
