import { CardDocs } from "@repo/design_system/app/molecules/docs/CardDocs";
import { useT } from "@repo/design_system/i18n/store";

export default function Docs() {
  const t = useT();
  return (
    <CardDocs
      overview={t("Amostras testadas nas unidades sanitárias, por província, distrito ou unidade sanitária, separadas pelo resultado do teste.", "Samples tested at health facilities, by province, district or health facility, split by test result.")}
      legend={[
        { label: t("Resultados Positivos", "Positive Results"), color: "#f54a00", description: t("MTB detectado.", "MTB detected.") },
        { label: t("Resultados Negativos", "Negative Results"), color: "#009689", description: t("MTB não detectado.", "MTB not detected.") },
        { label: t("Resultados Inválidos", "Invalid Results"), color: "#104e64", description: t("Testes com resultado inválido.", "Tests with an invalid result.") },
        { label: t("Resultados com Erros", "Results with Errors"), color: "#ffba00", description: t("Testes que terminaram com erro.", "Tests that ended with an error.") },
        { label: t("Sem resultado", "No result"), color: "#fd9a00", description: t("Amostras testadas menos as que têm resultado positivo, negativo, inválido ou erro.", "Tested samples minus those with a positive, negative, invalid or error result.") },
      ]}
      reading={[
        t("Cada barra é uma província, um distrito ou uma unidade sanitária, conforme o nível em que o relatório está.", "Each bar is a province, a district or a health facility, depending on the level the report is at."),
        t("A barra é empilhada: cada cor é um resultado e o total é o número de amostras testadas nesse local.", "The bar is stacked: each colour is a result and the total is the number of samples tested at that location."),
        t("O subtítulo mostra o período e o caminho seguido na navegação.", "The subtitle shows the period and the drill-down path followed."),
      ]}
      options={[
        t("Separadores Ultra e XDR: mudam o tipo de teste GeneXpert (Ultra 6 Cores ou XDR 10 Cores).", "Ultra and XDR tabs: switch the GeneXpert test type (Ultra 6 Cores or XDR 10 Cores)."),
        t("Clicar numa barra desce um nível: Província → Distrito → Unidade Sanitária. Na unidade sanitária abre a lista de pacientes.", "Clicking a bar drills down one level: Province → District → Health facility. At the health facility it opens the patient list."),
        t("Editar filtros: escolher o nível (Província, Distrito ou Unidade Sanitária), as unidades e o período.", "Edit filters: choose the level (Province, District or Health facility), the facilities and the period."),
        t("O menu permite Exportar para Excel, Exportar imagem e Reiniciar o relatório.", "The menu offers Export to Excel, Export image and Reset report."),
      ]}
      endpoint="/tb/gx/facilities/tested_samples/"
      notes={[t("Por omissão mostra os últimos 12 meses, ao nível de província.", "By default it shows the last 12 months, at province level.")]}
    />
  );
}
