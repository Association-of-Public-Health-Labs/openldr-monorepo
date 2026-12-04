"use client"
import { useEffect, useState, useMemo, useCallback } from "react";
import { PiMicrosoftExcelLogoFill } from "react-icons/pi";
import { MdOutlineFileDownload } from "react-icons/md";
import { useAuth, useUser } from "@clerk/nextjs";
import { VscDebugRestart } from "react-icons/vsc";
import { MainCard } from "@repo/design_system/app/organisms/cards/MainCard";
import { KeyIndicatorsCard } from "@repo/design_system/app/organisms/cards/KeyIndicatorsCard";
import Docs from "./docs";
import { useI18n, getLocale } from "@repo/design_system/i18n/store";
import { periodSubtitle, rangeJoiner } from "../i18n";
import { 
  DEFAULTS, 
  UI_CONFIG, 
  CHART_CONFIG,
  type ReportState,
  formatDateInPortuguese,
  getReportName
} from './constants';
import { 
  fetchKeyIndicatorsData, 
  prepareChartData, 
  getColumns, 
  handleApiError,
  getLastTwelveMonths
} from './actions';
import { exportChartToExcel } from './excel-export-utils';
import { exportChart } from './chart-export-utils';

export default function KeyIndicatorsReport() {
  const { getToken } = useAuth();
  const { user } = useUser();
  const { locale, t } = useI18n();

  const [reportState, setReportState] = useState<ReportState>({
    timeInterval: DEFAULTS.TIME_INTERVAL,
    activeTab: DEFAULTS.ACTIVE_TAB,
    loading: DEFAULTS.LOADING,
    error: DEFAULTS.ERROR,
    data: DEFAULTS.DATA
  });

  // Memoized values
  const subtitle = useMemo(() => {
    const startFormatted = formatDateInPortuguese(reportState.timeInterval.startDate, locale);
    const endFormatted = formatDateInPortuguese(reportState.timeInterval.endDate, locale);
    return `${startFormatted} ${rangeJoiner(locale)} ${endFormatted}`;
  }, [reportState, locale]);

  const chartData = useMemo(() => prepareChartData(reportState.data, locale), [reportState.data, locale]);
  const columns = useMemo(() => getColumns(reportState.data, locale), [reportState.data, locale]);
  const tabLabels = useMemo(() => UI_CONFIG.TAB_LABELS.map((label) => t(label)), [t]);

  // Event handlers
  const handleExportToExcel = useCallback(() => {
    try {
      exportChartToExcel(chartData, getReportName(locale), subtitle);
    } catch (error) {
      console.error('Erro ao exportar para Excel:', error);
    }
  }, [chartData, subtitle, locale]);

  const handleTimeIntervalChange = useCallback((values: string[]) => {
    setReportState(prev => ({ 
      ...prev, 
      timeInterval: { startDate: values[0], endDate: values[1] }
    }));
  }, []);

  const handleRestart = useCallback(() => {
    setReportState(prev => ({ 
      ...prev, 
      timeInterval: getLastTwelveMonths(),
      activeTab: DEFAULTS.ACTIVE_TAB,
      data: DEFAULTS.DATA,
      error: null
    }));
  }, []);

  const fetchData = useCallback(async () => {
    try {
      setReportState(prev => ({ ...prev, loading: true, error: null }));
      const data = await fetchKeyIndicatorsData(getToken, reportState.timeInterval, reportState.activeTab);
      setReportState(prev => ({ ...prev, data, loading: false }));
    } catch (error) {
      setReportState(prev => ({ ...prev, loading: false, error: handleApiError(error, getLocale()) }));
    }
  }, [getToken, reportState.timeInterval, reportState.activeTab]);

  const mainCardOptions = useMemo(() => [
          {
              action: handleExportToExcel,
              icon: <PiMicrosoftExcelLogoFill size={20} />,
              label: t(UI_CONFIG.EXPORT_OPTIONS.EXCEL_LABEL),
              type: "primary" as const
          },
          {
              action: handleRestart,
              icon: <VscDebugRestart size={20} />,
              label: t(UI_CONFIG.EXPORT_OPTIONS.RESTART_LABEL),
              type: "primary" as const
          },
      ], [handleExportToExcel, handleRestart, t]);


  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return (
    <MainCard
      user={{
        email: user?.emailAddresses[0]?.emailAddress,
        name: user?.fullName
      }}
      reportType="national"
      headerProps={{
        sx: {
            padding: 2
        }
    }}
      additionalOptions={mainCardOptions}
      chartId={CHART_CONFIG.CHART_ID}
      documentation={<Docs />}
      loading={reportState.loading}
      subtitle={periodSubtitle(reportState.timeInterval.startDate, reportState.timeInterval.endDate, () => subtitle, locale)}
      title={getReportName(locale)}
      handleSubmit={handleTimeIntervalChange}
    >
      <KeyIndicatorsCard
        labels={tabLabels}
        onValueChange={(value) => setReportState(prev => ({ ...prev, activeTab: (UI_CONFIG.TABS[tabLabels.indexOf(value)] ?? value) as any }))}
        columns={columns}
        tab1={chartData}
        tab2={chartData}
        tab3={chartData}
      />
    </MainCard>
  );
}