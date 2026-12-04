import { CardDocs } from "@/components/card-docs";
import { EID_PRIMARY } from "@/lib/eid/series";
import { useI18n } from "@repo/design_system/i18n/store";
import { DRILL_ENDPOINT, ENDPOINT, NO_DATA_COLOR } from "./constants";

export default function Docs() {
  const { t } = useI18n();
  return (
    <CardDocs
      overview={t(
        "Amostras de diagnóstico precoce infantil (EID) por província requisitante, por distrito ao clicar numa província e por unidade sanitária ao clicar num distrito, no período seleccionado. Substitui a antiga página de província (/province/[nome]) do portal EID.",
        "Early infant diagnosis (EID) samples by requesting province, by district when a province is clicked and by health facility when a district is clicked, in the selected period. Replaces the old province page (/province/[name]) of the EID portal.",
      )}
      legend={[
        {
          label: t("Positividade", "Positivity"),
          color: EID_PRIMARY,
          description: t(
            "Quanto mais escura a cor, maior a positividade, relativa à mais alta do mapa visível.",
            "The darker the colour, the higher the positivity, relative to the highest on the visible map.",
          ),
        },
        { label: t("Sem dados", "No data"), color: NO_DATA_COLOR, description: t("Sem amostras no período.", "No samples in the period.") },
      ]}
      reading={[
        t(
          "Nível nacional: cada província tem a cor da sua positividade (positivas ÷ testadas) dividida pela mais alta das províncias; o cursor mostra Positividade, Registadas, Testadas, Convencional e PoC.",
          "National level: each province is coloured by its positivity (positive ÷ tested) divided by the highest of the provinces; hovering shows Positivity, Registered, Tested, Conventional and PoC.",
        ),
        t("Nível de província: o mapa dos seus distritos, com a mesma regra de cor.", "Province level: the map of its districts, with the same colour rule."),
        t(
          "Nível de distrito: tabela das unidades sanitárias requisitantes, com Registadas, Testadas, Rejeitadas, Pendentes, Positivas e Positividade; a última linha soma o distrito. Amostras sem unidade sanitária aparecem como \"Sem unidade sanitária\".",
          "District level: table of the requesting health facilities, with Registered, Tested, Rejected, Pending, Positive and Positivity; the last row totals the district. Samples without a health facility appear as \"No health facility\".",
        ),
        t(
          "Nos níveis de distrito e de unidade sanitária, Convencional e PoC têm cada um as suas linhas (✱1); a antiga página de província mostrava os dados PoC nos dois separadores.",
          "At district and health facility level, Conventional and PoC each have their own rows (✱1); the old province page showed the PoC data on both tabs.",
        ),
        t(
          "Mapa nacional e indicadores das províncias (todos os tipos de laboratório): tudo conta as amostras registadas no período. Testada = com data de análise; Rejeitada = com código ou descrição de rejeição; Pendente = não rejeitada e sem resultado final.",
          "National map and province indicators (all laboratory types): everything counts the samples registered in the period. Tested = with an analysis date; Rejected = with a rejection code or description; Pending = not rejected and without a final result.",
        ),
        t(
          "Distritos e unidades sanitárias (Convencional ou PoC): Registadas, Rejeitadas e Pendentes contam as amostras registadas no período; Testadas e Positivas, as analisadas no período. Aqui Rejeitada = estado do resultado 'X', como no portal antigo; Pendente = sem resultado, não rejeitada e com estado diferente de 'X' (uma amostra sem estado, nulo, não conta como pendente).",
          "Districts and health facilities (Conventional or PoC): Registered, Rejected and Pending count the samples registered in the period; Tested and Positive, those analysed in the period. Here Rejected = result status 'X', as in the old portal; Pending = no result, not rejected and status other than 'X' (a sample with no status, null, does not count as pending).",
        ),
        t(
          "Positivas e Pendentes lêem o resultado final (FinalResult) de cada amostra, convencional ou PoC (✱7).",
          "Positive and Pending read the final result (FinalResult) of each sample, conventional or PoC (✱7).",
        ),
        t(
          "Amostras sem província ou distrito requisitante não aparecem no mapa. A exportação Excel exporta o nível visível.",
          "Samples without a requesting province or district do not appear on the map. The Excel export exports the visible level.",
        ),
      ]}
      filters={[
        t("Editar período: intervalo de datas (por omissão, últimos 12 meses).", "Edit period: date range (default: last 12 months)."),
        t(
          "Clique numa província para ver os seus distritos e num distrito para ver as suas unidades sanitárias.",
          "Click a province to see its districts and a district to see its health facilities.",
        ),
        t(
          "Convencional / PoC (níveis de distrito e de unidade sanitária): escolhe o tipo de laboratório (por omissão, Convencional). O mapa nacional mostra todas as amostras.",
          "Conventional / PoC (district and health facility levels): chooses the laboratory type (default: Conventional). The national map shows all samples.",
        ),
        t(
          "Na tabela, ordene clicando no título de uma coluna e procure uma unidade pelo nome.",
          "In the table, sort by clicking a column header and search for a facility by name.",
        ),
        t(
          "No topo, o caminho (Moçambique • Província • Distrito) leva ao nível anterior; Reiniciar o relatório volta ao mapa nacional, ao período por omissão e a Convencional.",
          "At the top, the path (Mozambique • Province • District) leads back to the previous level; Reset the report returns to the national map, the default period and Conventional.",
        ),
      ]}
      endpoint={`${ENDPOINT} ${t("e", "and")} ${DRILL_ENDPOINT}`}
    />
  );
}
