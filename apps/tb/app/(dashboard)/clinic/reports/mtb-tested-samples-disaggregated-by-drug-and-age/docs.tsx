import { CardDocs } from "@repo/design_system/app/molecules/docs/CardDocs";
import { useT } from "@repo/design_system/i18n/store";

export default function Docs() {
  const t = useT();
  return (
    <CardDocs
      overview={t(
        "Sensibilidade a um medicamento anti-tuberculose escolhido, por faixa etária, nas amostras testadas nas unidades sanitárias seleccionadas.",
        "Susceptibility to a chosen anti-TB drug, by age group, in the samples tested at the selected health facilities.",
      )}
      legend={[
        { label: t("Resistente", "Resistant"), color: "#f54a00", description: t("Resistência ao medicamento detectada.", "Drug resistance detected.") },
        { label: t("Sensível", "Susceptible"), color: "#009689", description: t("Resistência ao medicamento não detectada.", "Drug resistance not detected.") },
        { label: t("Indeterminado", "Indeterminate"), color: "#104e64", description: t("Resistência ao medicamento indeterminada.", "Drug resistance indeterminate.") },
      ]}
      reading={[
        t(
          "O eixo horizontal são as faixas etárias: 0-4, 5-9, 10-14 e assim por diante até 65+.",
          "The horizontal axis shows the age groups: 0-4, 5-9, 10-14 and so on up to 65+.",
        ),
        t(
          "Para cada faixa há uma barra por resultado; o valor é a soma das unidades sanitárias devolvidas pelo filtro.",
          "Each age group has one bar per result; the value is the sum over the health facilities returned by the filter.",
        ),
        t("O subtítulo mostra o período e as unidades seleccionadas.", "The subtitle shows the period and the selected facilities."),
      ]}
      options={[
        t(
          "Seletor de medicamento, por baixo do gráfico: Rifampicina (por omissão), Amicacina, Capreomicina, Etionamida, Kanamicina, Isoniazida ou Fluoroquinolona.",
          "Drug selector, below the chart: Rifampicin (default), Amikacin, Capreomycin, Ethionamide, Kanamycin, Isoniazid or Fluoroquinolone.",
        ),
        t(
          "Editar filtros: escolher o nível (Província, Distrito ou Unidade Sanitária), as unidades e o período.",
          "Edit filters: choose the level (Province, District or Health facility), the facilities and the period.",
        ),
        t(
          "O menu permite Exportar para Excel, Exportar imagem e Reiniciar o relatório.",
          "The menu offers Export to Excel, Export image and Reset report.",
        ),
      ]}
      endpoint="/tb/gx/facilities/tested_samples_disaggregated_by_drug_type_by_age/"
      notes={[
        t(
          "Por omissão mostra os últimos 12 meses, sem filtro de unidade. Clicar nas barras não faz nada neste cartão.",
          "By default it shows the last 12 months, with no facility filter. Clicking the bars does nothing on this card.",
        ),
      ]}
    />
  );
}
