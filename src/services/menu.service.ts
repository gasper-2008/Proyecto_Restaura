import { CONFIG } from "../config";
import type { MenuItem, RespuestaMenu } from "../types/Menu";

const API_URL = CONFIG.API_URL + CONFIG.ENDPOINTS.MENU;

export const fetchMenu = async (signal?: AbortSignal): Promise<MenuItem[]> => {
  const response = await fetch(API_URL, { signal });
  if (!response.ok) {
    throw new Error(`Error al obtener menú: ${response.status} ${response.statusText}`);
  }

  const jsonData: RespuestaMenu | MenuItem[] = await response.json();

  if (Array.isArray(jsonData)) {
    return jsonData;
  }

  if (jsonData && Array.isArray(jsonData.data)) {
    return jsonData.data;
  }

  return [];
};