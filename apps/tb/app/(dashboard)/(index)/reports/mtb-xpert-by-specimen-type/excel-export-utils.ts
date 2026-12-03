import * as XLSX from 'xlsx';
import { Data } from './constants';
import { prepareExcelData } from './actions';
import { getLocale } from '@repo/design_system/i18n/store';
import { tr } from '@repo/design_system/i18n/locale';

// ============================================================================
// EXCEL EXPORT UTILITIES
// ============================================================================

/**
 * Validates export data before processing
 */
export const validateExportData = (data: Data[]): boolean => {
  return Array.isArray(data) && data.length > 0;
};

/**
 * Prepares specimen type data for Excel export
 */
export const prepareSpecimenTypeDataForExcel = (data: Data[]): any[] => {
  if (!validateExportData(data)) {
    return [];
  }

  return prepareExcelData(data);
};

/**
 * Creates formatted worksheet with specimen type data
 */
export const createFormattedWorksheet = (
  data: any[],
  reportName: string,
  subtitle: string
): XLSX.WorkSheet => {
  // Create metadata rows
  const locale = getLocale();
  const metadataRows = [
    [reportName],
    [subtitle],
    [''],
    locale === 'en'
      ? ['Month', 'Year', 'Sputum', 'Stool', 'Urine', 'Blood', 'Pleural fluid', 'Other', 'Total']
      : ['Mês', 'Ano', 'Escarro', 'Fezes', 'Urina', 'Sangue', 'Líq. Pleural', 'Outro', 'Total']
  ];

  // Combine metadata with data
  const worksheetData = [
    ...metadataRows,
    ...data.map(row => [
      row['Mês'],
      row['Ano'],
      row['Expectoração'],
      row['Fezes'],
      row['Urina'],
      row['Sangue'],
      row['Líquido Pleural'],
      row['Outro'],
      row['Total']
    ])
  ];

  // Add totals row
  if (data.length > 0) {
    const totals = data.reduce((acc, row) => ({
      'Expectoração': acc['Expectoração'] + (row['Expectoração'] || 0),
      'Fezes': acc['Fezes'] + (row['Fezes'] || 0),
      'Urina': acc['Urina'] + (row['Urina'] || 0),
      'Sangue': acc['Sangue'] + (row['Sangue'] || 0),
      'Líquido Pleural': acc['Líquido Pleural'] + (row['Líquido Pleural'] || 0),
      'Outro': acc['Outro'] + (row['Outro'] || 0),
      'Total': acc['Total'] + (row['Total'] || 0)
    }), {
      'Expectoração': 0,
      'Fezes': 0,
      'Urina': 0,
      'Sangue': 0,
      'Líquido Pleural': 0,
      'Outro': 0,
      'Total': 0
    });

    worksheetData.push([
      'TOTAL',
      '',
      totals['Expectoração'],
      totals['Fezes'],
      totals['Urina'],
      totals['Sangue'],
      totals['Líquido Pleural'],
      totals['Outro'],
      totals['Total']
    ]);
  }

  return XLSX.utils.aoa_to_sheet(worksheetData);
};

/**
 * Applies formatting to the worksheet
 */
export const applyWorksheetFormatting = (
  worksheet: XLSX.WorkSheet,
  reportName: string
): void => {
  // Merge title cells
  if (!worksheet['!merges']) worksheet['!merges'] = [];
  worksheet['!merges'].push({ s: { r: 0, c: 0 }, e: { r: 0, c: 8 } });
  worksheet['!merges'].push({ s: { r: 1, c: 0 }, e: { r: 1, c: 8 } });

  // Set column widths
  worksheet['!cols'] = [
    { width: 15 }, // Mês
    { width: 10 }, // Ano
    { width: 14 }, // Expectoração
    { width: 12 }, // Fezes
    { width: 12 }, // Urina
    { width: 12 }, // Sangue
    { width: 16 }, // Líquido Pleural
    { width: 12 }, // Outro
    { width: 12 }  // Total
  ];
};

/**
 * Creates and saves the workbook
 */
export const createAndSaveWorkbook = (
  worksheet: XLSX.WorkSheet,
  filename: string
): void => {
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, tr(getLocale(), 'Dados por Tipo de Amostra', 'Data by Specimen Type'));
  XLSX.writeFile(workbook, filename);
};

/**
 * Main export function for specimen type chart data
 */
export const exportSpecimenTypeToExcel = (
  data: Data[],
  reportName: string,
  subtitle: string
): void => {
  try {
    // Validate data
    if (!validateExportData(data)) {
      throw new Error(tr(getLocale(), 'Dados inválidos para exportação', 'Invalid data for export'));
    }

    // Prepare data
    const excelData = prepareSpecimenTypeDataForExcel(data);
    
    if (excelData.length === 0) {
      throw new Error(tr(getLocale(), 'Nenhum dado disponível para exportação', 'No data available for export'));
    }

    // Create worksheet
    const worksheet = createFormattedWorksheet(excelData, reportName, subtitle);
    
    // Apply formatting
    applyWorksheetFormatting(worksheet, reportName);
    
    // Generate filename
    const timestamp = new Date().toISOString().split('T')[0];
    const filename = `${reportName.replace(/\s+/g, '_')}_${timestamp}.xlsx`;
    
    // Create and save workbook
    createAndSaveWorkbook(worksheet, filename);
    
  } catch (error) {
    console.error('Erro ao exportar para Excel:', error);
    throw new Error(tr(getLocale(), 'Falha ao exportar dados para Excel', 'Failed to export data to Excel'));
  }
};
