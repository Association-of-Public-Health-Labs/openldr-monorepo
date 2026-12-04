import { CardDocs } from "@repo/design_system/app/molecules/docs/CardDocs";
import { useT } from "@repo/design_system/i18n/store";

export default function Docs() {
  const t = useT();
  return (
    <CardDocs
      overview={t(
        "Número de amostras respondidas dentro e fora do prazo, por província, distrito ou unidade sanitária, para o intervalo de tempo escolhido.",
        "Number of samples answered within and outside the target time, by province, district or health facility, for the chosen time interval.",
      )}
      legend={[
        {
          label: t("Dentro do prazo (≤ 5, ≤ 7 ou ≤ 2 dias)", "Within target (≤ 5, ≤ 7 or ≤ 2 days)"),
          color: "#009689",
          description: t(
            "Amostras em que o intervalo escolhido foi igual ou inferior ao limite.",
            "Samples for which the chosen interval was equal to or below the limit.",
          ),
        },
        {
          label: t("Fora do prazo (> 5, > 7 ou > 2 dias)", "Outside target (> 5, > 7 or > 2 days)"),
          color: "#ef4444",
          description: t(
            "Amostras em que o intervalo escolhido ultrapassou o limite.",
            "Samples for which the chosen interval exceeded the limit.",
          ),
        },
      ]}
      reading={[
        t(
          "Cada barra é uma província, um distrito ou uma unidade sanitária, conforme o nível em que o relatório está.",
          "Each bar is a province, a district or a health facility, depending on the level the report is at.",
        ),
        t(
          "A altura de cada cor é o número de amostras dentro ou fora do prazo.",
          "The height of each colour is the number of samples within or outside the target time.",
        ),
        t(
          "O limite depende do intervalo: Colheita US → Recepção Lab, 5 dias; Colheita US → Validação no Lab, 7 dias; Recepção Lab → Validação no Lab, 2 dias.",
          "The limit depends on the interval: HF Collection → Lab Reception, 5 days; HF Collection → Lab Validation, 7 days; Lab Reception → Lab Validation, 2 days.",
        ),
      ]}
      options={[
        t(
          "Seletor de intervalo, por baixo do gráfico: Colheita US → Recepção Lab (por omissão), Colheita US → Validação no Lab ou Recepção Lab → Validação no Lab.",
          "Interval selector, below the chart: HF Collection → Lab Reception (default), HF Collection → Lab Validation or Lab Reception → Lab Validation.",
        ),
        t(
          "Separadores Ultra e XDR: mudam o tipo de teste GeneXpert (Ultra 6 Cores ou XDR 10 Cores).",
          "Ultra and XDR tabs: switch the GeneXpert test type (Ultra 6 Cores or XDR 10 Cores).",
        ),
        t(
          "Clicar numa barra desce um nível: Província → Distrito → Unidade Sanitária. Na unidade sanitária abre a lista de pacientes.",
          "Clicking a bar drills down one level: Province → District → Health facility. At the health facility it opens the patient list.",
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
      endpoint="/tb/gx/facilities/trl_samples_by_days_tb/"
      notes={[t("Por omissão mostra os últimos 12 meses, ao nível de província.", "By default it shows the last 12 months, at province level.")]}
    />
  );
}
