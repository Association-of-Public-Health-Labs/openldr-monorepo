import * as XLSX from 'xlsx';
// Removed file-saver import - using native browser APIs instead
// import { formatDateInPortuguese } from './constants';
import { formatDateInPortuguese, ExcelData } from './constants';
import { tr, type Locale } from '@repo/design_system/i18n/locale';
import { getLocale } from '@repo/design_system/i18n/store';

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

/**
 * Validate export data
 */
function validateExportData(data: ExcelData[]): boolean {
  if (!Array.isArray(data) || data.length === 0) {
    console.error('Export data is empty or invalid');
    return false;
  }

  return data.every(item =>
    item &&
    typeof item.Facility === 'string' &&
    typeof item.goodLabel === 'string' &&
    typeof item.badLabel === 'string' &&
    typeof item.good === 'number' &&
    typeof item.bad === 'number' &&
    typeof item.Total === 'number'
  );
}

/**
 * Prepare chart data for Excel export
 */
function prepareChartDataForExcel(
  data: ExcelData[],
  reportName: string,
  intervalType: string,
  subtitle: string,
  locale: Locale = "pt"
): any[][] {
  if (!validateExportData(data)) {
    throw new Error('Dados inválidos para exportação');
  }

  const goodLabel = data[0].goodLabel;
  const badLabel = data[0].badLabel;

  const headers = [
    tr(locale, 'Unidade Sanitária', 'Health facility'),
    goodLabel,
    badLabel,
    'Total'
  ];

  // Create metadata rows
  const metadataRows = [
    [reportName],
    [subtitle],
    [intervalType],
    [''],
    headers
  ];

  // Add data rows
  const dataRows = data.map(item => [
    item.Facility,
    item.good,
    item.bad,
    item.Total
  ]);

  // Calculate totals
  const totals = [
    'TOTAL',
    data.reduce((sum, item) => sum + item.good, 0),
    data.reduce((sum, item) => sum + item.bad, 0),
    data.reduce((sum, item) => sum + item.Total, 0)
  ];

  return [
    ...metadataRows,
    ...dataRows,
    [''],
    totals
  ];
}

/**
 * Create formatted worksheet
 */
function createFormattedWorksheet(
  worksheetData: any[][],
  reportName: string
): XLSX.WorkSheet {
  const ws = XLSX.utils.aoa_to_sheet(worksheetData);
  
  // Set column widths
  const colWidths = [
    { wch: 25 }, // Unidade Sanitária
    { wch: 14 }, // dentro do alvo
    { wch: 14 }, // fora do alvo
    { wch: 12 }, // Total
  ];

  ws['!cols'] = colWidths;
  
  return ws;
}

/**
 * Apply worksheet formatting
 */
function applyWorksheetFormatting(
  ws: XLSX.WorkSheet,
  reportName: string
): void {
  // Merge title cells (A1:D1)
  if (!ws['!merges']) ws['!merges'] = [];
  ws['!merges'].push({ s: { r: 0, c: 0 }, e: { r: 0, c: 3 } });

  // Merge subtitle cells (A2:D2)
  ws['!merges'].push({ s: { r: 1, c: 0 }, e: { r: 1, c: 3 } });

  // Merge interval type cells (A3:D3)
  ws['!merges'].push({ s: { r: 2, c: 0 }, e: { r: 2, c: 3 } });
}

// ============================================================================
// UTILITY FUNCTIONS FOR FILE DOWNLOAD
// ============================================================================

/**
 * Download blob as file using native browser APIs
 */
function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Create and save workbook
 */
function createAndSaveWorkbook(
  ws: XLSX.WorkSheet,
  filename: string,
  locale: Locale = "pt"
): void {
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, tr(locale, 'Tempo de Resposta', 'Turnaround Time'));
  
  const excelBuffer = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
  const blob = new Blob([excelBuffer], { 
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' 
  });
  
  // Use native browser download instead of file-saver
  downloadBlob(blob, filename);
}

// ============================================================================
// MAIN EXPORT FUNCTION
// ============================================================================

/**
 * Export chart data to Excel
 */
export function exportChartToExcel(
  data: ExcelData[],
  filename: string,
  reportName: string,
  intervalType: string,
  subtitle: string,
  facilityType: string,
  locale: Locale = getLocale()
): void {
  try {
    if (!validateExportData(data)) {
      throw new Error('Dados inválidos para exportação Excel');
    }

    // Prepare worksheet data
    const worksheetData = prepareChartDataForExcel(
      data,
      reportName,
      intervalType,
      subtitle,
      locale
    );

    // Create formatted worksheet
    const ws = createFormattedWorksheet(worksheetData, reportName);
    
    // Apply formatting
    applyWorksheetFormatting(ws, reportName);
    
    // Create and save workbook
    const timestamp = new Date().toISOString().split('T')[0];
    const finalFilename = `${filename}_${timestamp}.xlsx`;
    
    createAndSaveWorkbook(ws, finalFilename, locale);
    
    console.log('Excel export completed successfully');
    
  } catch (error) {
    console.error('Error exporting to Excel:', error);
    throw new Error(`Erro ao exportar para Excel: ${error instanceof Error ? error.message : 'Erro desconhecido'}`);
  }
}

/**
 * Export convenience function for chart exports
 */
export function exportChart(
  data: ExcelData[],
  reportName: string,
  intervalType: string,
  subtitle: string,
  facilityType: string
): void {
  const filename = `tempo_resposta_${intervalType.toLowerCase().replace(/__/g, '_')}`;
  
  exportChartToExcel(
    data,
    filename,
    reportName,
    intervalType,
    subtitle,
    facilityType
  );
}
