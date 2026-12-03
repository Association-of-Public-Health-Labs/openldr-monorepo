import { CardDocs } from "@/components/card-docs";
import { RESULT_COLORS } from "@/lib/eid/series";
import { useI18n } from "@repo/design_system/i18n/store";
import { ENDPOINT } from "./constants";

export default function Docs() {
  const { t } = useI18n();
  return (
    <CardDocs
      overview={t("Amostras testadas por mês, separadas por resultado (positivo ou negativo).", "Tested samples by month, split by result (positive or negative).")}
      legend={[
        { label: t("Positivo", "Positive"), color: RESULT_COLORS.positive, description: t("Amostras com resultado positivo.", "Samples with a positive result.") },
        { label: t("Negativo", "Negative"), color: RESULT_COLORS.negative, description: t("Testadas menos Positivas.", "Tested minus Positive.") },
      ]}
      reading={[
        t("Contam-se as amostras analisadas (com data de análise), excluídas as rejeitadas. Positivo = amostras positivas; Negativo = Testadas − Positivas (✱7), nunca inferior a zero.", "Analysed samples (with an analysis date) are counted, excluding rejected ones. Positive = positive samples; Negative = Tested − Positive (✱7), never below zero."),
        t("Todos: todas as amostras testadas. Convencional / PoC: nas rotas mensais a separação usa apenas IsPoc (PoC = Yes), sem a regra dos equipamentos PIMA/MPIMA; por isso os totais podem diferir dos cartões por laboratório.", "All: all tested samples. Conventional / PoC: in the monthly routes the split uses IsPoc only (PoC = Yes), without the PIMA/MPIMA equipment rule; so the totals can differ from the by-laboratory cards."),
        t("O título leva o sufixo (Convencional) ou (PoC) quando um destes separadores está escolhido.", "The title gets the suffix (Conventional) or (PoC) when one of these tabs is selected."),
      ]}
      filters={[
        t("Editar período: intervalo de datas (por omissão, últimos 12 meses).", "Edit period: date range (default: last 12 months)."),
        t("Todos / Convencional / PoC: escolhe o tipo de laboratório (por omissão, Todos).", "All / Conventional / PoC: chooses the laboratory type (default: All)."),
        t("Seleccionar laboratórios: laboratórios convencionais e locais PoC (estes com o sufixo (PoC)).", "Select laboratories: conventional laboratories and PoC sites (the latter with the suffix (PoC))."),
      ]}
      endpoint={ENDPOINT}
    />
  );
}
