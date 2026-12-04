import { CardDocs } from "@repo/design_system/app/molecules/docs/CardDocs";
import { useT } from "@repo/design_system/i18n/store";

export default function Docs() {
  const t = useT();
  return (
    <CardDocs
      overview={t(
        "Tempo médio, em dias, de cada etapa do circuito da amostra, mês a mês, para as unidades sanitárias seleccionadas.",
        "Average time, in days, of each stage of the sample circuit, month by month, for the selected health facilities.",
      )}
      legend={[
        { label: t("Colheita US → Recepção Lab", "HF Collection → Lab Reception"), color: "#3498db", description: t("Dias entre a colheita na unidade sanitária e a recepção no laboratório.", "Days between collection at the health facility and reception at the laboratory.") },
        { label: t("Recepção Lab → Registo no Lab", "Lab Reception → Lab Registration"), color: "#2ecc71", description: t("Dias entre a recepção e o registo no laboratório.", "Days between reception and registration at the laboratory.") },
        { label: t("Registo no Lab → Análise no Lab", "Lab Registration → Lab Analysis"), color: "#f39c12", description: t("Dias entre o registo e a análise no laboratório.", "Days between registration and analysis at the laboratory.") },
        { label: t("Análise no Lab → Validação no Lab", "Lab Analysis → Lab Validation"), color: "#e74c3c", description: t("Dias entre a análise e a validação no laboratório.", "Days between analysis and validation at the laboratory.") },
      ]}
      reading={[
        t(
          "Cada barra é um mês do período escolhido.",
          "Each bar is a month of the chosen period.",
        ),
        t(
          "O eixo vertical é a média em dias; as cores empilham-se, por isso a altura total é a soma dos tempos médios das quatro etapas.",
          "The vertical axis is the average in days; the colours are stacked, so the total height is the sum of the average times of the four stages.",
        ),
        t("O subtítulo mostra o período e as unidades seleccionadas.", "The subtitle shows the period and the selected facilities."),
      ]}
      options={[
        t(
          "Separadores Ultra e XDR: mudam o tipo de teste GeneXpert (Ultra 6 Cores ou XDR 10 Cores).",
          "Ultra and XDR tabs: switch the GeneXpert test type (Ultra 6 Cores or XDR 10 Cores).",
        ),
        t(
          "Editar filtros: escolher o nível (Província, Distrito ou Unidade Sanitária), as unidades e o período.",
          "Edit filters: choose the level (Province, District or Health facility), the facilities and the period.",
        ),
        t(
          "O menu permite Exportar para Excel, Exportar como Imagem e Reiniciar.",
          "The menu offers Export to Excel, Export as Image and Reset.",
        ),
      ]}
      endpoint="/tb/gx/facilities/trl_samples_avg_by_days_by_month/"
      notes={[t("Por omissão mostra os últimos 12 meses, sem filtro de unidade.", "By default it shows the last 12 months, with no facility filter.")]}
    />
  );
}
