import type { ApiResponse } from "./Api";

export interface Chef {
  id: number;
  nombre: string;
  cargo: string;
  especialidad: string;
  imagen: string;
  estado: number;
}
export type RespuestaChefs = ApiResponse<Chef[]>;