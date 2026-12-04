import * as XLSX from 'xlsx';
import { tr, type Locale } from "@repo/design_system/i18n/locale";
import { formatReportDateRange } from "../shared/i18n";
import { ChartData, REJECTION_REASONS } from './constants';

interface ReportState {
    timeInterval: {
        startDate: string;
        endDate: string;
    };
    facilityType: string;
    activeTab: string;
}

type GetFacilityPropertyFunction = (facilityType: string, label: string) => Record<string, string>;

// ============================================================================
// VALIDATION AND DATA PREPARATION
// ============================================================================

export const validateExportData = (chartData: ChartData): boolean => {
    return chartData && chartData.labels && chartData.series && 
           chartData.labels.length > 0 && chartData.series.length > 0;
};

export const prepareChartDataForExcel = (
    chartData: ChartData,
    getFacilityProperty: GetFacilityPropertyFunction,
    facilityType: string,
    activeTab: string,
    locale: Locale = "pt"
): any[] => {
    if (!validateExportData(chartData)) {
        return [];
    }

    return chartData.labels.map((label, index) => {
        const facilityProperty = getFacilityProperty(facilityType, label);
        const row: any = { ...facilityProperty };

        // Add data for each rejection reason series
        chartData.series.forEach(series => {
            row[series.name] = series.data[index] || 0;
        });

        // Calculate total rejected samples for this facility
        const totalRejected = chartData.series.reduce((sum, series) => {
            return sum + (series.data[index] || 0);
        }, 0);
        row[tr(locale, 'Total Rejeitadas', 'Total Rejected')] = totalRejected;

        return row;
    });
};

// ============================================================================
// WORKSHEET CREATION AND FORMATTING
// ============================================================================

export const createFormattedWorksheet = (
    data: any[],
    reportName: string,
    timeInterval: { startDate: string; endDate: string },
    activeTab: string,
    locale: Locale = "pt"
): XLSX.WorkSheet => {
    const dateRange = formatReportDateRange(timeInterval.startDate, timeInterval.endDate, locale);
    
    // Create title row with active tab
    const titleRow = [`${reportName} - ${activeTab.toUpperCase()} - ${dateRange}`];
    
    // Create worksheet with title and data
    const worksheetData = [
        titleRow,
        [], // Empty row for spacing
        ...data.length > 0 ? [Object.keys(data[0]), ...data.map(row => Object.values(row))] : []
    ];

    return XLSX.utils.aoa_to_sheet(worksheetData);
};

export const applyWorksheetFormatting = (worksheet: XLSX.WorkSheet): void => {
    const range = XLSX.utils.decode_range(worksheet['!ref'] || 'A1');
    
    // Merge title cells
    if (range.e.c > 0) {
        worksheet['!merges'] = [{ s: { r: 0, c: 0 }, e: { r: 0, c: range.e.c } }];
    }
    
    // Set column widths - wider for rejection reason columns
    const colWidths = [];
    for (let col = 0; col <= range.e.c; col++) {
        // First column (facility) gets wider width, others get standard width
        colWidths.push({ wch: col === 0 ? 25 : 18 });
    }
    worksheet['!cols'] = colWidths;
};

// ============================================================================
// WORKBOOK CREATION AND FILE SAVING
// ============================================================================

export const createAndSaveWorkbook = (
    worksheet: XLSX.WorkSheet,
    reportName: string,
    timeInterval: { startDate: string; endDate: string },
    activeTab: string,
    locale: Locale = "pt"
): void => {
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, tr(locale, 'Dados', 'Data'));

    const dateRange = formatReportDateRange(timeInterval.startDate, timeInterval.endDate, locale);
    const fileName = `${reportName}_${activeTab.toUpperCase()}_${dateRange}.xlsx`;

    XLSX.writeFile(workbook, fileName);
};

// ============================================================================
// MAIN EXPORT FUNCTION
// ============================================================================

export const exportChartToExcel = async (
    chartData: ChartData,
    reportState: ReportState,
    reportName: string,
    getFacilityProperty: GetFacilityPropertyFunction,
    locale: Locale = "pt"
): Promise<void> => {
    try {
        // Validate data
        if (!validateExportData(chartData)) {
            throw new Error('Dados do gráfico inválidos para exportação');
        }

        // Prepare data
        const excelData = prepareChartDataForExcel(
            chartData,
            getFacilityProperty,
            reportState.facilityType,
            reportState.activeTab,
            locale
        );

        // Create worksheet
        const worksheet = createFormattedWorksheet(
            excelData,
            reportName,
            reportState.timeInterval,
            reportState.activeTab,
            locale
        );

        // Apply formatting
        applyWorksheetFormatting(worksheet);

        // Create and save workbook
        createAndSaveWorkbook(worksheet, reportName, reportState.timeInterval, reportState.activeTab, locale);

    } catch (error) {
        console.error('Erro ao exportar para Excel:', error);
        throw error;
    }
};
