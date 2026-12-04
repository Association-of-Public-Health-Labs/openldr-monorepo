import type { Locale } from "../../i18n/locale";
import type { Params } from "./params";
import { getLocale } from "../../i18n/store";

export class ApiError extends Error {
  status: number | null;
  constructor(message: string, status: number | null) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

/** Message for an HTTP status (Portuguese by default). 5xx text from the server is never shown. */
export function errorMessage(status: number | null, locale: Locale = "pt"): string {
  const en = locale === "en";
  if (status === 401) return en ? "Your session has expired. Please sign in again." : "A sua sessão expirou. Inicie sessão novamente.";
  if (status === 403) return en ? "Access restricted to users with Administrator permission." : "Acesso restrito a utilizadores com permissão de Administrador.";
  if (status === 400) return en ? "Invalid parameters. Check the date range and the filters." : "Parâmetros inválidos. Verifique o intervalo de datas e os filtros.";
  if (status === null)
    return en ? "Could not reach the server. Check the connection and try again." : "Não foi possível contactar o servidor. Verifique a ligação e tente novamente.";
  return en ? "A server error occurred. Please try again." : "Ocorreu um erro no servidor. Tente novamente.";
}

export function cleanParams(params: Params): Params {
  const out: Params = {};
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === "") continue;
    if (Array.isArray(value) && value.length === 0) continue;
    out[key] = value;
  }
  return out;
}

/** A 200 whose body is not an array is treated as a server error. */
export function asList<T>(data: unknown): T[] {
  if (!Array.isArray(data)) throw new ApiError(errorMessage(500, getLocale()), 500);
  return data as T[];
}
