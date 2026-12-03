"use client"
import { useEffect, useState } from "react";
import { useAIChat } from "@repo/ai/src/context/ai-chat-provider";
import { Stacked } from "@repo/design_system/app/atoms/charts/apex/Stacked";
import { PiMicrosoftExcelLogoFill } from "react-icons/pi";
import { IoImageOutline } from "react-icons/io5";
import { VscDebugRestart } from "react-icons/vsc";
import { HiOutlineDocumentText } from "react-icons/hi";
import { TbMessage2Question } from "react-icons/tb";
import { MainCard } from "@repo/design_system/app/organisms/cards/MainCard";
import { prepareDataForExport, downloadCSV, formatDateForFilename } from "./excel-report";
import { CardProvider } from "@repo/design_system/contexts";
import { Tabs, TabsContent } from "@repo/design_system/components/ui/tabs";
import { SegmentedTabsList, SegmentedTabsTrigger } from "@repo/design_system/components/ui/segmented-tabs";
import { useI18n } from "@repo/design_system/i18n/store";
import { periodSubtitle, rangeJoiner } from "../i18n";


const endpoint = `${process.env.NEXT_PUBLIC_OPENLDR_API}/tb/gx/summary/positivity_by_month/`;
const reportName = "Relatório de MTB Xpert Ultra por mês";

export function MTBXpertUltraFacilities() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [timeInterval, setTimeInterval] = useState<{ startDate: string; endDate: string }>({ startDate: "2024-01-01", endDate: "2024-12-31" });
  // const [csvFile, setCsvFile] = useState<CsvFileProps | undefined>();
  const [activeTab, setActiveTab] = useState<("ultra" | "xdr")>("ultra");
  const { locale, t, intl } = useI18n();

  const params = {
    reportName: reportName,
    endpoint: endpoint,
    facilityType: "province",
    description: `
        Este relatório faz parte do painel de controle de Tuberculose (TB) e apresenta dados mensais sobre os resultados dos testes de TB realizados. O relatório inclui informações detalhadas sobre:
        - Número de casos onde MTB (Mycobacterium tuberculosis) foi detectado
        - Número de casos onde MTB não foi detectado
        - Casos com resultados inválidos
        - Casos sem resultados
        - Número de erros ocorridos
        - Total de testes realizados por mês
        
        Os dados são organizados cronologicamente por mês e ano, permitindo análise de tendências e padrões ao longo do tempo. Este relatório é fundamental para monitorar a eficácia dos testes de TB e identificar possíveis áreas que necessitam de melhorias no processo de diagnóstico.
      `,
    data: []
  }

  const { openChat } = useAIChat({
    reportName: reportName,
    endpoint: endpoint,
    facilityType: "province",
    description: `
        Este relatório faz parte do painel de controle de Tuberculose (TB) e apresenta dados mensais sobre os resultados dos testes de TB realizados. O relatório inclui informações detalhadas sobre:
        - Número de casos onde MTB (Mycobacterium tuberculosis) foi detectado
        - Número de casos onde MTB não foi detectado
        - Casos com resultados inválidos
        - Casos sem resultados
        - Número de erros ocorridos
        - Total de testes realizados por mês
        
        Os dados são organizados cronologicamente por mês e ano, permitindo análise de tendências e padrões ao longo do tempo. Este relatório é fundamental para monitorar a eficácia dos testes de TB e identificar possíveis áreas que necessitam de melhorias no processo de diagnóstico.
      `,
    data: []
  });

  const fetchDataFromApi = async (startDate: string, endDate: string, activeTab: string) => {
    try {
      setLoading(true);
      const url = new URL(endpoint);
      url.searchParams.append("interval_dates", `${startDate}, ${endDate}`);
      url.searchParams.append("genexpert_result_type", activeTab === "ultra" ? "Ultra 6 Cores" : "XDR 10 Cores");
      
      const response = await fetch(url.toString());
      if (!response.ok) {
        throw new Error("Failed to fetch data");
      }
      const data = await response.json();
      setData(data);
      setError(null);
    } catch (error) {
      console.error("Error fetching data:", error);
      setError(error instanceof Error ? error.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDataFromApi(timeInterval.startDate, timeInterval.endDate, activeTab);
  }, [timeInterval, activeTab]);

  const prepareChartData = () => {
    if (!data?.data) return {
      labels: [],
      series: []
    };

    const labels = data.data.map((item: any) => item.district);
    const series = [
      {
        name: t('MTB Detectado', 'MTB Detected'),
        data: data.data.map((item: any) => item.mtb_detected),
        group: 'apexcharts-axis-0'
      },
      {
        name: t('MTB Não Detectado', 'MTB Not Detected'),
        data: data.data.map((item: any) => item.mtb_not_detected),
        group: 'apexcharts-axis-0'
      },
      {
        name: t('Inválido', 'Invalid'),
        data: data.data.map((item: any) => item.invalid),
        group: 'apexcharts-axis-0'
      },
      {
        name: t('Sem Resultado', 'No result'),
        data: data.data.map((item: any) => item.no_result),
        group: 'apexcharts-axis-0'
      },
      {
        name: t('Erros', 'Errors'),
        data: data.data.map((item: any) => item.errors),
        group: 'apexcharts-axis-0'
      }
    ];

    return { labels, series };
  };

  // Update CSV file when data changes
  useEffect(() => {
    if (data?.data) {
      const csvFileData = prepareDataForExport(data.data, {
        filename: `relatorio-mtb-xpert-ultra-${formatDateForFilename(new Date())}.csv`
      });
      // setCsvFile(csvFileData);
    }
  }, [data]);

  const handleExportToExcel = () => {
    // if (csvFile) {
    //   downloadCSV(csvFile);
    // }
  };

  const { labels, series } = prepareChartData();

  return (
    <MainCard
      additionalOptions={[
        {
          action: handleExportToExcel,
          icon: <PiMicrosoftExcelLogoFill size={20} />,
          label: t("Exportar para Excel", "Export to Excel"),
          type: "primary"
        },
        {
          action: () => {},
          icon: <IoImageOutline size={20} />,
          label: t("Exportar imagem", "Export image"),
          type: "primary"
        },
        {
          action: () => fetchDataFromApi(timeInterval.startDate, timeInterval.endDate, activeTab),
          icon: <VscDebugRestart size={20} />,
          label: t("Reiniciar o relatorio", "Reset report"),
          type: "primary"
        },
        {
          action: () => {},
          icon: <HiOutlineDocumentText size={20} />,
          label: t("Ver a Documentação", "View documentation"),
          type: "secondary"
        },
        {
          action: () => {openChat(params)},
          icon: <TbMessage2Question size={20} />,
          label: t("Duvidas e Sugestões", "Questions and suggestions"),
          type: "secondary"
        }
      ]}
      chartId="tb-stacked-chart"
      documentation={<div><h3>Documentation</h3><p>This section contains the documentation for the MainCard component.</p></div>}
      headerProps={{
        sx: {
          padding: 2
        }
      }}
      height="auto"
      id="tb-main-card"
      labType="poc"
      loading={loading}
      reportType="national"
      subtitle={periodSubtitle(timeInterval.startDate, timeInterval.endDate, (s, e) => [s, e].map((d) => new Date(d).toLocaleDateString(locale === "en" ? intl : "pt-BR", { day: "2-digit", month: "long", year: "numeric" })).join(` ${rangeJoiner(locale)} `), locale)}
      title={t(reportName, "MTB Xpert Ultra by Month")}
      user={{
        email: "john.doe@example.com",
        name: "John Doe"
      }}
      width="100%"
      handleSubmit={(values) => {
        setTimeInterval({startDate: values?.[0], endDate: values?.[1]});
      }}
    >
      <Tabs 
        defaultValue="ultra" 
        className="w-full"
        onValueChange={(value) => setActiveTab(value as "ultra" | "xdr")}
      >
        <SegmentedTabsList className="mx-4 ml-auto">
          <SegmentedTabsTrigger value="ultra">
            Ultra
          </SegmentedTabsTrigger>
          <SegmentedTabsTrigger value="xdr">
            XDR
          </SegmentedTabsTrigger>
        </SegmentedTabsList>
        <TabsContent value="ultra" className="px-4 pb-4">
          <Stacked
            id="tb-stacked-chart"
            height={400}
            labels={labels}
            onClick={() => {}}
            series={series}
            yLabel={t("Número de Casos", "Number of cases")}
          />
        </TabsContent>
        <TabsContent value="xdr" className="px-4 pb-4">
         
        </TabsContent>
      </Tabs>
      {/* <div className="p-4">
        {error ? (
          <div className="text-red-500">Error: {error}</div>
        ) : (
          <Stacked
            id="tb-stacked-chart"
            height={400}
            labels={labels}
            onClick={() => {}}
            series={series}
            yLabel={t("Número de Casos", "Number of cases")}
          />
        )}
      </div> */}
    </MainCard>
  );
}