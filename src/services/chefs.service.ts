import { CONFIG } from "../config";
import type { Chef, RespuestaChefs } from "../types";

const API_URL = CONFIG.API_URL + CONFIG.ENDPOINTS.CHEFS;

export const fetchChefs = async (signal?: AbortSignal): Promise<Chef[]> => {
  const response = await fetch(API_URL, { signal });
  if (!response.ok) {
    throw new Error(`Error al obtener los chefs: ${response.status} ${response.statusText}`);
  }

  const jsonData: RespuestaChefs | Chef[] = await response.json();

  if (Array.isArray(jsonData)) {
    return jsonData;
  }

  if (jsonData && Array.isArray(jsonData.data)) {
    return jsonData.data;
  }

  return [];
};