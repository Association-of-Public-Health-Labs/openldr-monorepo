import { CardDocs } from "@/components/card-docs";
import { RESULT_COLORS } from "@/lib/eid/series";
import { useI18n } from "@repo/design_system/i18n/store";
import { ENDPOINT } from "./constants";

export default function Docs() {
  const { t } = useI18n();
  return (
    <CardDocs
      overview={t("Amostras testadas em pontos de atendimento (PoC), por província, separadas por resultado (positivo ou negativo).", "Samples tested at points of care (PoC), by province, split by result (positive or negative).")}
      legend={[
        { label: t("Positivo", "Positive"), color: RESULT_COLORS.positive, description: t("Amostras com resultado positivo.", "Samples with a positive result.") },
        { label: t("Negativo", "Negative"), color: RESULT_COLORS.negative, description: t("Testadas menos Positivas.", "Tested minus Positive.") },
      ]}
      reading={[
        t("Contam-se as amostras analisadas (com data de análise), excluídas as rejeitadas. Positivo = amostras positivas; Negativo = Testadas − Positivas (✱7), nunca inferior a zero.", "Analysed samples (with an analysis date) are counted, excluding rejected ones. Positive = positive samples; Negative = Tested − Positive (✱7), never below zero."),
        t("PoC (✱6): amostra marcada como PoC (IsPoc = Yes) ou analisada num equipamento PIMA/MPIMA. Aplica-se a regra completa de PoC.", "PoC (✱6): a sample flagged as PoC (IsPoc = Yes) or analysed on PIMA/MPIMA equipment. The full PoC rule applies."),
        t("O primeiro nível é a província. Clique numa barra para descer: província → distrito → unidade sanitária. A unidade sanitária é o último nível.", "The first level is the province. Click a bar to drill down: province → district → health facility. The health facility is the last level."),
        t("O subtítulo mostra o caminho percorrido (por exemplo, Gaza → Chókwè).", "The subtitle shows the path taken (for example, Gaza → Chókwè)."),
        t("Reiniciar o relatório volta ao nível das províncias e limpa a selecção de laboratórios.", "Resetting the report returns to the province level and clears the laboratory selection."),
      ]}
      filters={[
        t("Editar período: intervalo de datas (por omissão, últimos 12 meses).", "Edit period: date range (default: last 12 months)."),
        t("Seleccionar laboratórios: locais PoC. A descida mantém-se dentro dos locais escolhidos.", "Select laboratories: PoC sites. The drill-down stays within the chosen sites."),
      ]}
      endpoint={ENDPOINT}
    />
  );
}
