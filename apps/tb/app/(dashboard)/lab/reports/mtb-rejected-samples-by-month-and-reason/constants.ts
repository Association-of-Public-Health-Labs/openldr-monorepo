import { LabType } from "./actions";
import { getLastTwelveMonths } from "./actions";

export const ENDPOINT = `${process.env.NEXT_PUBLIC_OPENLDR_API}/tb/gx/laboratories/rejected_samples_by_reason_by_month/`;
export const DEFAULT_TIME_INTERVAL = getLastTwelveMonths();
export const DEFAULT_LAB_TYPE: LabType = "Conventional";
export const REPORT_NAME = "Relatório de Amostras Rejeitadas por mês e motivo";
export const REPORT_NAME_EN = "Rejected Samples Report by Month and Reason";