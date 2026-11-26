export interface MenuItem {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  imagen_url: string;
  categoria: string;
}

export interface RespuestaMenu {
  success: boolean;
  data: MenuItem[];
}