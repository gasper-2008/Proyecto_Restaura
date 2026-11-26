import type { ApiResponse } from "./Api";


export interface MenuItem {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  imagen_url: string;
  categoria: string;
}

export type RespuestaMenu = ApiResponse<MenuItem[]>;