import { CONFIG } from "../config";
import type {
  CategoriaEspecial,
  EspecialDetalle,
  RespuestaCategoriasEspeciales,
  RespuestaEspeciales,
} from "../types";

const CATEGORIAS_URL = CONFIG.API_URL + CONFIG.ENDPOINTS.CATEGORIAS_ESPECIALES;
const ESPECIALES_URL = CONFIG.API_URL + CONFIG.ENDPOINTS.ESPECIALES;

export const fetchCategoriasEspeciales = async (
  signal?: AbortSignal
): Promise<CategoriaEspecial[]> => {
  const response = await fetch(CATEGORIAS_URL, { signal });
  if (!response.ok) {
    throw new Error(
      `Error al obtener categorías de especiales: ${response.status} ${response.statusText}`
    );
  }

  const jsonData: RespuestaCategoriasEspeciales | CategoriaEspecial[] =
    await response.json();

  if (Array.isArray(jsonData)) {
    return jsonData;
  }

  if (jsonData && Array.isArray(jsonData.data)) {
    return jsonData.data;
  }

  return [];
};

export const fetchEspeciales = async (
  idCategoria?: number | null,
  signal?: AbortSignal
): Promise<EspecialDetalle[]> => {
  const url = new URL(ESPECIALES_URL);
  if (idCategoria !== undefined && idCategoria !== null) {
    url.searchParams.append("id_categoria", idCategoria.toString());
  }

  const response = await fetch(url.toString(), { signal });
  if (!response.ok) {
    throw new Error(
      `Error al obtener los especiales: ${response.status} ${response.statusText}`
    );
  }

  const jsonData: RespuestaEspeciales | EspecialDetalle[] =
    await response.json();

  if (Array.isArray(jsonData)) {
    return jsonData;
  }

  if (jsonData && Array.isArray(jsonData.data)) {
    return jsonData.data;
  }

  return [];
};