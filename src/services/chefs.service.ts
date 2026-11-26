import { CONFIG } from "../config";
import type { Chef } from "../types/Chef";

export const chefsService = {
  async obtenerTodos(): Promise<Chef[]> {
    const response = await fetch(`${CONFIG.API_URL}${CONFIG.ENDPOINTS.CHEFS}`);
    if (!response.ok) {
      throw new Error("Error al obtener los chefs");
    }
    const data = await response.json();
    return Array.isArray(data) ? data : data.data || [];
  },
};