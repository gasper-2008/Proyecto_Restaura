import { CONFIG } from "../config";
import type { CategoriaEspecial, EspecialDetalle } from "../types/Especial";

export const especialesService = {
  async obtenerCategorias(): Promise<CategoriaEspecial[]> {
    const response = await fetch(
      `${CONFIG.API_URL}${CONFIG.ENDPOINTS.CATEGORIAS_ESPECIALES}`
    );
    if (!response.ok) {
      throw new Error("Error al obtener las categorías de especiales");
    }
    const data = await response.json();
    return Array.isArray(data) ? data : data.data || [];
  },

  async obtenerEspeciales(idCategoria?: number | null): Promise<EspecialDetalle[]> {
    const query = idCategoria ? `?id_categoria=${idCategoria}` : "";
    const response = await fetch(
      `${CONFIG.API_URL}${CONFIG.ENDPOINTS.ESPECIALES}${query}`
    );
    if (!response.ok) {
      throw new Error("Error al obtener los especiales");
    }
    const data = await response.json();
    return Array.isArray(data) ? data : data.data || [];
  },
};