export const CONFIG = {
  API_URL:
    import.meta.env.VITE_API_BASE_URL ||
    "https://peraltaloayza.alwaysdata.net/api-restaura",
  ENV: import.meta.env.VITE_ENVIRONMENT || "production",

  ENDPOINTS: {
    MENU: "/menu",
    CHEFS: "/chefs",
    CATEGORIAS_ESPECIALES: "/categorias-especiales",
    ESPECIALES: "/especiales",
  },
} as const;