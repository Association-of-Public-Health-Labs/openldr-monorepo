import * as XLSX from 'xlsx';
import { Data } from './actions';
import { tr, type Locale } from '@repo/design_system/i18n/locale';
import { getLocale } from '@repo/design_system/i18n/store';

export const validateExportData = (data: Data[]): boolean => {
  return Array.isArray(data) && data.length > 0;
};

export const prepareChartDataForExcel = (data: Data[], locale: Locale = "pt") => {
  if (!validateExportData(data)) {
    return [];
  }

  return data.map(item => ({
    [tr(locale, 'Instalação', 'Facility')]: item.Facility,
    [tr(locale, 'Colheita US → Recepção Lab', 'HF Collection → Lab Reception')]: item.colheita_us__recepcao_lab || 0,
    [tr(locale, 'Recepção Lab → Registo no Lab', 'Lab Reception → Lab Registration')]: item.recepcao_lab__registo_no_lab || 0,
    [tr(locale, 'Registo no Lab → Análise no Lab', 'Lab Registration → Lab Analysis')]: item.registo_no_lab__analise_no_lab || 0,
    [tr(locale, 'Análise no Lab → Validação no Lab', 'Lab Analysis → Lab Validation')]: item.analise_no_lab__validacao_no_lab || 0,
    [tr(locale, 'Total', 'Total')]: item.Total || 0,
  }));
};

export const exportChartToExcel = (
  data: Data[],
  reportName: string,
  subtitle: string,
  locale: Locale = getLocale()
) => {
  try {
    if (!validateExportData(data)) {
      throw new Error('Dados inválidos para exportação');
    }

    const chartData = prepareChartDataForExcel(data, locale);

    const metadataRows = [
      [reportName],
      [subtitle],
      [''],
    ];

    const worksheetData = [...metadataRows, ...chartData];
    const worksheet = XLSX.utils.json_to_sheet(worksheetData, { skipHeader: true });

    if (!worksheet['!merges']) worksheet['!merges'] = [];
    worksheet['!merges'].push(
      { s: { c: 0, r: 0 }, e: { c: 5, r: 0 } },
      { s: { c: 0, r: 1 }, e: { c: 5, r: 1 } }
    );

    worksheet['!cols'] = [
      { wch: 25 },
      { wch: 28 },
      { wch: 28 },
      { wch: 28 },
      { wch: 30 },
      { wch: 10 },
    ];

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, tr(locale, 'Tempo de Resposta', 'Turnaround Time'));

    const timestamp = new Date().toISOString().split('T')[0];
    const filename = `${reportName.replace(/\s+/g, '_')}_${timestamp}.xlsx`;

    XLSX.writeFile(workbook, filename);

    return { success: true, filename };
  } catch (error) {
    console.error('Erro ao exportar para Excel:', error);
    throw error;
  }
};
