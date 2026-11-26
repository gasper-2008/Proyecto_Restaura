import type { ApiResponse } from "./Api";

export interface CategoriaEspecial {
  id: number;
  nombre: string;
  descripcion: string;
}

export interface EspecialDetalle {
  id: number;
  id_categoria: number;
  categoria?: string;
  nombre: string;
  precio: number | string;
  descripcion: string;
  imagen: string;
}

export type RespuestaCategoriasEspeciales = ApiResponse<CategoriaEspecial[]>;
export type RespuestaEspeciales = ApiResponse<EspecialDetalle[]>;