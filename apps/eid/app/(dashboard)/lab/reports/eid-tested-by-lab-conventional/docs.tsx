import { CardDocs } from "@/components/card-docs";
import { RESULT_COLORS } from "@/lib/eid/series";
import { useI18n } from "@repo/design_system/i18n/store";
import { ENDPOINT } from "./constants";

export default function Docs() {
  const { t } = useI18n();
  return (
    <CardDocs
      overview={t("Amostras testadas por laboratório convencional, separadas por resultado (positivo ou negativo).", "Tested samples by conventional laboratory, split by result (positive or negative).")}
      legend={[
        { label: t("Positivo", "Positive"), color: RESULT_COLORS.positive, description: t("Amostras com resultado positivo.", "Samples with a positive result.") },
        { label: t("Negativo", "Negative"), color: RESULT_COLORS.negative, description: t("Testadas menos Positivas.", "Tested minus Positive.") },
      ]}
      reading={[
        t("Contam-se as amostras analisadas (com data de análise), excluídas as rejeitadas. Positivo = amostras positivas; Negativo = Testadas − Positivas (✱7), nunca inferior a zero.", "Analysed samples (with an analysis date) are counted, excluding rejected ones. Positive = positive samples; Negative = Tested − Positive (✱7), never below zero."),
        t("Convencional (✱6): amostra com IsPoc = No e não analisada em equipamento PIMA/MPIMA. Aplica-se a regra completa de laboratório convencional.", "Conventional (✱6): a sample with IsPoc = No and not analysed on PIMA/MPIMA equipment. The full conventional laboratory rule applies."),
        t("Clique numa barra para descer um nível: laboratório → província → distrito → unidade sanitária. A unidade sanitária é o último nível.", "Click a bar to drill down one level: laboratory → province → district → health facility. The health facility is the last level."),
        t("O subtítulo mostra o caminho percorrido (por exemplo, Lab X → Gaza → Chókwè).", "The subtitle shows the path taken (for example, Lab X → Gaza → Chókwè)."),
        t("Reiniciar o relatório volta ao primeiro nível e limpa a selecção de laboratórios.", "Resetting the report returns to the first level and clears the laboratory selection."),
      ]}
      filters={[
        t("Editar período: intervalo de datas (por omissão, últimos 12 meses).", "Edit period: date range (default: last 12 months)."),
        t("Seleccionar laboratórios: laboratórios convencionais. A descida mantém-se dentro dos laboratórios escolhidos.", "Select laboratories: conventional laboratories. The drill-down stays within the chosen laboratories."),
      ]}
      endpoint={ENDPOINT}
    />
  );
}
