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
import { useI18n, getLocale } from "@repo/design_system/i18n/store";
import { tr } from "@repo/design_system/i18n/locale";
import { periodSubtitle, rangeJoiner } from "../i18n";

// Local imports
import { 
    ReportState, 
    ActiveTab, 
    DEFAULTS, 
    CHART_CONFIG, 
    UI_CONFIG,
    getLastTwelveMonths,
    getReportName,
    formatDateInPortuguese 
} from "./constants";
import { fetchDataFromApi, prepareChartData } from "./actions";
import { exportChartToExcel } from "./excel-export-utils";
import { exportChart } from "./chart-export-utils";
import Docs from "./docs";

// =============================================================================
// TYPES
// =============================================================================

// Types are imported from constants.ts

// =============================================================================
// MAIN COMPONENT
// =============================================================================

export function MTBXpertByAge() {
    // =============================================================================
    // STATE
    // =============================================================================
    
    const [reportState, setReportState] = useState<ReportState>({
        timeInterval: getLastTwelveMonths(),
        activeTab: DEFAULTS.ACTIVE_TAB,
        loading: false,
        error: null,
        data: [],
    });

    const { user } = useUser();
    const { getToken } = useAuth();
    const { locale, t } = useI18n();

    // =============================================================================
    // MEMOIZED VALUES
    // =============================================================================

    const subtitle = useMemo(() => {
        const startFormatted = formatDateInPortuguese(reportState.timeInterval.startDate, locale);
        const endFormatted = formatDateInPortuguese(reportState.timeInterval.endDate, locale);
        return periodSubtitle(reportState.timeInterval.startDate, reportState.timeInterval.endDate, () => `${startFormatted} ${rangeJoiner(locale)} ${endFormatted}`, locale);
    }, [reportState, locale]);

    const reportName = useMemo(() => {
        return getReportName(reportState.activeTab, locale);
    }, [reportState.activeTab, locale]);

    const chartData = useMemo(() => {
        return prepareChartData(reportState.data, locale);
    }, [reportState.data, locale]);

    // =============================================================================
    // API FUNCTIONS
    // =============================================================================

    const fetchDataFromApiCallback = useCallback(async () => {
        try {
            setReportState(prev => ({ ...prev, loading: true, error: null }));
            
            const data = await fetchDataFromApi(
                reportState.timeInterval,
                reportState.activeTab,
                getToken
            );
            
            setReportState(prev => ({ ...prev, data, loading: false }));
        } catch (error: any) {
            console.error("Error fetching data:", error);
            
            const locale = getLocale();
            let errorMessage = tr(locale, "Erro ao carregar dados", "Error loading data");
            
            if (error.code === 'ECONNABORTED') {
                errorMessage = tr(locale, "Tempo limite excedido. Tente novamente.", "Request timed out. Please try again.");
            } else if (error.response?.status === 404) {
                errorMessage = tr(locale, "Dados não encontrados para o período selecionado.", "No data found for the selected period.");
            } else if (error.response?.status >= 500) {
                errorMessage = tr(locale, "Erro no servidor. Tente novamente mais tarde.", "Server error. Please try again later.");
            } else if (error.message?.includes('Network Error')) {
                errorMessage = tr(locale, "Erro de conexão. Verifique sua internet.", "Connection error. Check your internet connection.");
            }
            
            setReportState(prev => ({ 
                ...prev, 
                error: errorMessage, 
                loading: false 
            }));
        }
    }, [reportState.timeInterval, reportState.activeTab, getToken]);

    // =============================================================================
    // EVENT HANDLERS
    // =============================================================================

    const handleExportToExcel = useCallback(async () => {
        try {
            await exportChartToExcel(
                reportState.data,
                reportState.activeTab,
                reportState.timeInterval
            );
        } catch (error) {
            console.error("Error exporting to Excel:", error);
            setReportState(prev => ({ 
                ...prev, 
                error: tr(getLocale(), "Erro ao exportar para Excel. Tente novamente.", "Error exporting to Excel. Please try again.") 
            }));
        }
    }, [reportState.data, reportState.activeTab, reportState.timeInterval]);

    const handleExportToImage = useCallback(async () => {
        try {
            await exportChart(reportState.activeTab);
        } catch (error) {
            console.error("Error exporting chart image:", error);
            setReportState(prev => ({ 
                ...prev, 
                error: tr(getLocale(), "Erro ao exportar imagem. Tente novamente.", "Error exporting image. Please try again.") 
            }));
        }
    }, [reportState.activeTab]);

    const handleRestart = useCallback(() => {
        setReportState(prev => ({
            ...prev,
            timeInterval: getLastTwelveMonths(),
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
        setReportState(prev => ({
            ...prev,
            timeInterval: {
                startDate: values[0],
                endDate: values[1]
            },
            error: null,
        }));
    }, []);

    const mainCardOptions = useMemo(() => [
        {
            action: handleExportToExcel,
            icon: <PiMicrosoftExcelLogoFill size={20} />,
            label: t(UI_CONFIG.EXPORT_OPTIONS.EXCEL.LABEL),
            type: 'primary' as const
        },
        {
            action: handleExportToImage,
            icon: <IoImageOutline size={20} />,
            label: t(UI_CONFIG.EXPORT_OPTIONS.IMAGE.LABEL),
            type: 'primary' as const
        },
        {
            action: handleRestart,
            icon: <VscDebugRestart size={20} />,
            label: t(UI_CONFIG.RESTART_LABEL),
            type: 'primary' as const
        },
    ], [handleExportToExcel, handleExportToImage, handleRestart, t]);

    // =============================================================================
    // EFFECTS
    // =============================================================================

    useEffect(() => {
        fetchDataFromApiCallback();
    }, [fetchDataFromApiCallback]);

    // =============================================================================
    // RENDER
    // =============================================================================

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
                id="mtb-xpert-age-main-card"
                loading={reportState.loading}
                reportType="national"
                subtitle={subtitle}
                title={reportName}
                user={{
                    email: user?.emailAddresses[0]?.emailAddress,
                    name: user?.fullName
                }}
                width="100%"
                handleSubmit={handleSubmit}
                // error={reportState.error}
            >
                <Tabs
                    defaultValue={DEFAULTS.ACTIVE_TAB}
                    className="w-full"
                    onValueChange={handleTabChange}
                    value={reportState.activeTab}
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
                        <TabsContent 
                            key={tab.value}
                            value={tab.value} 
                            className="px-4 pb-4"
                        >
                            <Stacked
                                id={CHART_CONFIG.CHART_ID}
                                height={CHART_CONFIG.HEIGHT}
                                labels={chartData.labels}
                                onClick={() => {}}
                                series={chartData.series}
                                yLabel={t(CHART_CONFIG.Y_LABEL)}
                            />
                        </TabsContent>
                    ))}
                </Tabs>
            </MainCard>
        </div>
    );
}