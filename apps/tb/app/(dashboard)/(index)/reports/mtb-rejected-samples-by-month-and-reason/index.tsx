"use client"
import { useEffect, useState, useMemo, useCallback } from "react";
import axios from "axios";
import { StackedWithLine } from "@repo/design_system/app/atoms/charts/apex/StackedWithLine";
import { PiMicrosoftExcelLogoFill } from "react-icons/pi";
import { IoImageOutline } from "react-icons/io5";
import { VscDebugRestart } from "react-icons/vsc";
import { HiOutlineDocumentText } from "react-icons/hi";
import { MainCard } from "@repo/design_system/app/organisms/cards/MainCard";
import { Tabs, TabsContent } from "@repo/design_system/components/ui/tabs";
import { SegmentedTabsList, SegmentedTabsTrigger } from "@repo/design_system/components/ui/segmented-tabs";
import { DEFAULT_LAB_TYPE, DEFAULT_TIME_INTERVAL, ENDPOINT, UI_CONFIG, formatDateInPortuguese } from "./constants";
import { useI18n, getLocale } from "@repo/design_system/i18n/store";
import { tr } from "@repo/design_system/i18n/locale";
import { periodSubtitle, rangeJoiner } from "../i18n";
import {
  LabType,
  getReportName,
  FacilityOptions,
  ActiveTab,
  Data,
  buildApiParams,
  prepareChartData,
  retryWithBackoff
} from "./actions";
import { exportChartToExcel } from "./excel-export-utils";
import { exportChart } from "./chart-export-utils";
import Docs from "./docs";
import { useAuth, useUser } from "@clerk/nextjs";
import { api } from "../../../../../config/api";

// Main component
export default function MTBRejectedSamplesByMonthAndReason() {
  // State
  const [data, setData] = useState<Data[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<ActiveTab>("ultra");
  const [timeInterval, setTimeInterval] = useState(DEFAULT_TIME_INTERVAL);
  const [labs, setLabs] = useState<FacilityOptions[]>([]);
  const [labType, setLabType] = useState<LabType>(DEFAULT_LAB_TYPE);
  const [disaggregation, setDisaggregation] = useState(false);
  const { user } = useUser();
  const { getToken } = useAuth();
  const { locale, t } = useI18n();

  // Memoized values
  const subtitle = useMemo(() => {
    const startFormatted = formatDateInPortuguese(timeInterval.startDate, locale);
    const endFormatted = formatDateInPortuguese(timeInterval.endDate, locale);
    return `${startFormatted} ${rangeJoiner(locale)} ${endFormatted}`;
  }, [timeInterval, locale]);

  const reportName = useMemo(() => getReportName(activeTab, locale), [activeTab, locale]);

   // API call with retry mechanism
   const fetchDataFromApi = useCallback(async (
    startDate: string,
    endDate: string,
    disaggregation: boolean,
    activeTab: ActiveTab,
    labs: FacilityOptions[],
    labType: LabType
  ) => {
    try {
      setLoading(true);
      setError(null);

      const params = buildApiParams(
        { startDate, endDate },
        activeTab,
        labs,
        labType,
        disaggregation
      );

      const token = await getToken();

      const response = await retryWithBackoff(async () => {
        return await api(token).get(ENDPOINT, {
          params,
          paramsSerializer: { indexes: null },
          timeout: 60000
        });
      }, 3, 1000);

      if (response.data?.length > 0) {
        setData(response.data);
        setError(null);
      } else {
        setData([]);
        setError(tr(getLocale(), "Nenhum dado encontrado para o período selecionado.", "No data found for the selected period."));
      }
    } catch (error: any) {
      const locale = getLocale();
      let errorMessage = tr(locale, "Erro desconhecido", "Unknown error");

      if (axios.isAxiosError(error)) {
        if (error.code === 'ECONNABORTED' || error.message.includes('timeout')) {
          errorMessage = tr(locale, "Tempo limite excedido. O servidor demorou muito para responder. Tente novamente.", "Request timed out. The server took too long to respond. Please try again.");
        } else if (error.response?.status === 404) {
          errorMessage = tr(locale, "Endpoint não encontrado. Verifique a configuração da API.", "Endpoint not found. Check the API configuration.");
        } else if (error.response?.status >= 500) {
          errorMessage = tr(locale, "Erro interno do servidor. Tente novamente em alguns minutos.", "Internal server error. Please try again in a few minutes.");
        } else if (error.message.includes('Network Error')) {
          errorMessage = tr(locale, "Erro de rede. Verifique sua conexão com a internet.", "Network error. Check your internet connection.");
        } else {
          errorMessage = error.response?.data?.message || error.message;
        }
      } else if (error instanceof Error) {
        errorMessage = error.message;
      }

      console.error("Error fetching data:", errorMessage);
      setError(errorMessage);
      setData([]);
    } finally {
      setLoading(false);
    }
  }, [getToken]);

    // Event handlers
    const handleRestart = useCallback(() => {
        setDisaggregation(false);
        setLabs([]);
        setLabType(DEFAULT_LAB_TYPE);
        fetchDataFromApi(timeInterval.startDate, timeInterval.endDate, false, activeTab, [], DEFAULT_LAB_TYPE);
      }, [timeInterval, activeTab, fetchDataFromApi]);

      const handleTabChange = useCallback((value: string) => {
        const newActiveTab = value as ActiveTab;
        setActiveTab(newActiveTab);
      }, []);

      const handleChartClick = useCallback((label: string) => {
        if (!label) return;
        // Chart click functionality can be implemented here if needed
      }, []);

      const handleSubmit = useCallback((dates: string[], labs: FacilityOptions[], labType: LabType) => {
        setLabs(labs);
        setLabType(labType);
        setTimeInterval({ startDate: dates[0], endDate: dates[1] });
      }, []);

  // Data preparation
  const { labels, series } = useMemo(() => prepareChartData(data, locale), [data, locale]);

  // Export handlers
  const handleExportToExcel = useCallback(async () => {
    try {
      await exportChartToExcel(data, reportName, subtitle);
    } catch (error) {
      console.error('Erro ao exportar para Excel:', error);
      alert(tr(getLocale(), 'Erro ao exportar dados para Excel. Tente novamente.', 'Error exporting data to Excel. Please try again.'));
    }
  }, [data, reportName, subtitle]);

  const handleExportToImage = useCallback(async () => {
    try {
      const timestamp = new Date().toISOString().split('T')[0];
      const filename = `${reportName.replace(/\s+/g, '_')}_${timestamp}.png`;
      await exportChart('tb-stacked-chart', filename, 'png');
    } catch (error) {
      console.error('Erro ao exportar imagem:', error);
      alert(tr(getLocale(), 'Erro ao exportar imagem do gráfico. Tente novamente.', 'Error exporting chart image. Please try again.'));
    }
  }, [reportName]);

   const mainCardOptions = useMemo(() => [
          {
              action: handleExportToExcel,
              icon: <PiMicrosoftExcelLogoFill size={20} />,
              label: t(UI_CONFIG.EXPORT_OPTIONS.EXCEL_LABEL),
              type: "primary" as const
          },
          {
              action: handleExportToImage,
              icon: <IoImageOutline size={20} />,
              label: t(UI_CONFIG.EXPORT_OPTIONS.IMAGE_LABEL),
              type: "primary" as const
          },
          {
              action: handleRestart,
              icon: <VscDebugRestart size={20} />,
              label: t(UI_CONFIG.EXPORT_OPTIONS.RESTART_LABEL),
              type: "primary" as const
          },
      ], [handleExportToExcel, handleExportToImage, handleRestart, t]);

  // Effects
  useEffect(() => {
    fetchDataFromApi(timeInterval.startDate, timeInterval.endDate, disaggregation, activeTab, labs, labType);
  }, [timeInterval, disaggregation, activeTab, labs, labType, fetchDataFromApi]);

  return (
    <MainCard
      additionalOptions={mainCardOptions}
      chartId="tb-stacked-chart"
      documentation={<Docs />}
      headerProps={{ sx: { padding: 2 } }}
      height="auto"
      id="tb-main-card"
      labType="poc"
      loading={loading}
      reportType="national"
      subtitle={periodSubtitle(timeInterval.startDate, timeInterval.endDate, () => subtitle, locale)}
      title={reportName}
      user={{
        email: user?.emailAddresses[0]?.emailAddress,
        name: user?.fullName
      }}
      width="100%"
      handleSubmit={handleSubmit as any}
    >
      <Tabs
        defaultValue="ultra"
        className="w-full"
        onValueChange={handleTabChange}
      >
        <SegmentedTabsList className="mx-4 ml-auto">
          <SegmentedTabsTrigger
            value="ultra"
          >
            Ultra
          </SegmentedTabsTrigger>
          <SegmentedTabsTrigger
            value="xdr"
          >
            XDR
          </SegmentedTabsTrigger>
        </SegmentedTabsList>

        <TabsContent value="ultra" className="px-4 pb-4">
          <StackedWithLine
            id="tb-stacked-chart"
            height={350}
            labels={labels}
            onClick={handleChartClick}
            series={series}
            lineValue={5}
            lineLabel={t("Limiar (5%)", "Threshold (5%)")}
            lineColor="#FF4560"
            lineDashArray={5}
          />
        </TabsContent>

        <TabsContent value="xdr" className="px-4 pb-4">
          <StackedWithLine
            id="tb-stacked-chart"
            height={350}
            labels={labels}
            onClick={handleChartClick}
            series={series}
            lineValue={5}
            lineLabel={t("Limiar (5%)", "Threshold (5%)")}
            lineColor="#FF4560"
            lineDashArray={5}
          />
        </TabsContent>
      </Tabs>
    </MainCard>
  );
}
