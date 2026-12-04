import { MainCard } from "@repo/design_system/app/organisms/cards/MainCard";
import { useEffect, useState, useMemo, useCallback } from "react";
import { HiOutlineDocumentText } from "react-icons/hi";
import { IoImageOutline } from "react-icons/io5";
import { PiMicrosoftExcelLogoFill } from "react-icons/pi";
import { TbMessage2Question } from "react-icons/tb";
import { VscDebugRestart } from "react-icons/vsc";
import { Stacked } from "@repo/design_system/app/atoms/charts/apex/Stacked";
import { Tabs, TabsContent } from "@repo/design_system/components/ui/tabs";
import { SegmentedTabsList, SegmentedTabsTrigger } from "@repo/design_system/components/ui/segmented-tabs";
import { useAuth, useUser } from "@clerk/nextjs";
import Docs from "./docs";
import { useI18n, getLocale } from "@repo/design_system/i18n/store";
import { tr } from "@repo/design_system/i18n/locale";
import { periodSubtitle, rangeJoiner } from "../i18n";

// Import utilities and constants
import {
  DEFAULTS,
  CHART_CONFIG,
  UI_CONFIG,
  ReportState,
  ActiveTab,
  TimeInterval,
  formatDateInPortuguese,
  getReportName,
} from './constants';
import {
  fetchSpecimenTypeData,
  prepareChartData,
  formatErrorMessage,
  getLastTwelveMonths,
} from './actions';
import { exportSpecimenTypeToExcel } from './excel-export-utils';
import { exportChart } from './chart-export-utils';

// ============================================================================
// TYPES
// ============================================================================
// All types are imported from constants.ts

// ============================================================================
// MAIN COMPONENT
// ============================================================================
export function MTBXpertBySpecimenType() {
  const { user } = useUser();
  const { getToken } = useAuth();
  const { locale, t } = useI18n();

  // ============================================================================
  // STATE
  // ============================================================================
  const [reportState, setReportState] = useState<ReportState>({
    timeInterval: DEFAULTS.TIME_INTERVAL,
    activeTab: DEFAULTS.ACTIVE_TAB,
    loading: false,
    error: null,
    data: [],
  });

  // ============================================================================
  // MEMOIZED VALUES
  // ============================================================================
  const subtitle = useMemo(() => {
    const startDate = formatDateInPortuguese(reportState.timeInterval.startDate, locale);
    const endDate = formatDateInPortuguese(reportState.timeInterval.endDate, locale);
    return `${startDate} ${rangeJoiner(locale)} ${endDate}`;
  }, [reportState.timeInterval, locale]);

  const reportName = useMemo(() => {
    return getReportName(reportState.activeTab, locale);
  }, [reportState, locale]);

  const chartData = useMemo(() => {
    return prepareChartData(reportState.data, locale);
  }, [reportState.data, locale]);


  // ============================================================================
  // API FUNCTIONS
  // ============================================================================
  const fetchDataFromApi = useCallback(async (
    timeInterval: TimeInterval,
    activeTab: ActiveTab
  ) => {
    try {
      setReportState(prev => ({ ...prev, loading: true, error: null }));

      const token = await getToken();
      const data = await fetchSpecimenTypeData(token, timeInterval, activeTab);

      setReportState(prev => ({
        ...prev,
        data: data || [],
        loading: false,
        error: null,
      }));
    } catch (error: any) {
      const errorMessage = formatErrorMessage(error, getLocale());
      setReportState(prev => ({
        ...prev,
        loading: false,
        error: errorMessage,
        data: [],
      }));
    }
  }, [getToken]);

  // ============================================================================
  // EVENT HANDLERS
  // ============================================================================
  const handleExportToExcel = useCallback(() => {
    try {
      if (!reportState.data || reportState.data.length === 0) {
        throw new Error(tr(getLocale(), 'Nenhum dado disponível para exportação', 'No data available for export'));
      }

      exportSpecimenTypeToExcel(reportState.data, reportName, subtitle);
    } catch (error: any) {
      console.error('Erro ao exportar para Excel:', error);
      setReportState(prev => ({
        ...prev,
        error: error.message || tr(getLocale(), 'Erro ao exportar dados para Excel', 'Error exporting data to Excel')
      }));
    }
  }, [reportState.data, reportName, subtitle]);

  const handleExportToImage = useCallback(async () => {
    try {
      if (!reportState.data || reportState.data.length === 0) {
        throw new Error(tr(getLocale(), 'Nenhum dado disponível para exportação', 'No data available for export'));
      }

      const timestamp = new Date().toISOString().split('T')[0];
      const filename = `${reportName.replace(/\s+/g, '_')}_${timestamp}.png`;
      
      await exportChart(CHART_CONFIG.CHART_ID, filename);
    } catch (error: any) {
      console.error('Erro ao exportar imagem:', error);
      setReportState(prev => ({
        ...prev,
        error: error.message || tr(getLocale(), 'Erro ao exportar gráfico como imagem', 'Error exporting chart as image')
      }));
    }
  }, [reportState.data, reportName]);

  const handleRestart = useCallback(() => {
    const defaultTimeInterval = getLastTwelveMonths();
    setReportState(prev => ({
      ...prev,
      timeInterval: defaultTimeInterval,
      activeTab: DEFAULTS.ACTIVE_TAB,
      error: null,
    }));
  }, []);

  const handleTabChange = useCallback((value: string) => {
    const newActiveTab = value as ActiveTab;
    setReportState(prev => ({
      ...prev,
      activeTab: newActiveTab,
      error: null,
    }));
  }, []);

  const handleSubmit = useCallback((values: string[]) => {
    if (values && values.length >= 2) {
      const newTimeInterval: TimeInterval = {
        startDate: values[0],
        endDate: values[1],
      };
      setReportState(prev => ({
        ...prev,
        timeInterval: newTimeInterval,
        error: null,
      }));
    }
  }, []);

  const mainCardOptions = useMemo(() => [
    {
      action: handleExportToExcel,
      icon: <PiMicrosoftExcelLogoFill size={20} />,
      label: t(UI_CONFIG.MENU.EXPORT_EXCEL),
      type: 'primary' as const
    },
    {
      action: handleExportToImage,
      icon: <IoImageOutline size={20} />,
      label: t(UI_CONFIG.MENU.EXPORT_IMAGE),
      type: 'primary' as const
    },
    {
      action: handleRestart,
      icon: <VscDebugRestart size={20} />,
      label: t(UI_CONFIG.MENU.RESTART),
      type: 'primary' as const
    },
  ], [handleExportToExcel, handleExportToImage, handleRestart, t]);

  // ============================================================================
  // EFFECTS
  // ============================================================================
  useEffect(() => {
    fetchDataFromApi(reportState.timeInterval, reportState.activeTab);
  }, [reportState.timeInterval, reportState.activeTab, fetchDataFromApi]);

  // ============================================================================
  // RENDER
  // ============================================================================
  return (
    <div>
      <MainCard
        additionalOptions={mainCardOptions}
        chartId={CHART_CONFIG.CHART_ID}
        documentation={<Docs />}
        headerProps={{
          sx: {
            padding: 2
          }
        }}
        height="auto"
        id={UI_CONFIG.MAIN_CARD.ID}
        loading={reportState.loading}
        reportType={UI_CONFIG.MAIN_CARD.REPORT_TYPE}
        subtitle={periodSubtitle(reportState.timeInterval.startDate, reportState.timeInterval.endDate, () => subtitle, locale)}
        title={reportName}
        user={{
          email: user?.emailAddresses[0]?.emailAddress,
          name: user?.fullName
        }}
        width="100%"
        handleSubmit={handleSubmit}
      >
        <Tabs 
          defaultValue={DEFAULTS.ACTIVE_TAB}
          value={reportState.activeTab}
          className="w-full"
          onValueChange={handleTabChange}
        >
          <SegmentedTabsList className="mx-4 ml-auto">
            {UI_CONFIG.TABS.map((tab) => (
              <SegmentedTabsTrigger 
                key={tab.value}
                value={tab.value}
              >
                {tab.label}
              </SegmentedTabsTrigger>
            ))}
          </SegmentedTabsList>
          
          {UI_CONFIG.TABS.map((tab) => (
            <TabsContent key={tab.value} value={tab.value} className="px-4 pb-4">
              <Stacked
                id={CHART_CONFIG.CHART_ID}
                height={CHART_CONFIG.HEIGHT}
                labels={chartData.labels}
                onClick={() => {}} // No drill-down functionality for this report
                series={chartData.series}
                yLabel={t(CHART_CONFIG.Y_LABEL)}
                colors={[...CHART_CONFIG.COLORS]}
              />
            </TabsContent>
          ))}
        </Tabs>
      </MainCard>
    </div>
  );
}