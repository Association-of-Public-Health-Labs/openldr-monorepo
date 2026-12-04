import axios from "axios";
import { api } from "@/config/api";

import { ApiError, asList, cleanParams, errorMessage } from "@repo/design_system/lib/report/api";
import type { Params } from "@repo/design_system/lib/report/params";
import { getLocale } from "@repo/design_system/i18n/store";

export type { Params };
export { ApiError, cleanParams, errorMessage };

export const EID_BASE = "/hiv/eid";

export async function eidGet<T>(path: string, params: Params, token: string | null): Promise<T> {
  try {
    const res = await api(token ?? "").get<T>(`${EID_BASE}${path}`, {
      params: cleanParams(params),
      paramsSerializer: { indexes: null },
    });
    return res.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const status = error.response?.status ?? null;
      throw new ApiError(errorMessage(status, getLocale()), status);
    }
    throw new ApiError(errorMessage(500, getLocale()), 500);
  }
}

/** Like eidGet, but for list endpoints: a 200 whose body is not an array is treated as a server error. */
export async function eidGetList<T>(path: string, params: Params, token: string | null): Promise<T[]> {
  return asList<T>(await eidGet<unknown>(path, params, token));
}
