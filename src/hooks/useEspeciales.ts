import { useQuery } from "@tanstack/react-query";
import {
  fetchCategoriasEspeciales,
  fetchEspeciales,
} from "../services/especiales.service";

export const useCategoriasEspeciales = () => {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["categorias-especiales"],
    queryFn: ({ signal }) => fetchCategoriasEspeciales(signal),
  });

  const categorias = Array.isArray(data) ? data : [];

  return {
    categorias,
    cargando: isLoading,
    error: error ? error.message : null,
    hasCategorias: categorias.length > 0,
    refetch,
  };
};

export const useEspeciales = (idCategoria?: number | null) => {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["especiales", idCategoria ?? "todos"],
    queryFn: ({ signal }) => fetchEspeciales(idCategoria, signal),
  });

  const especiales = Array.isArray(data) ? data : [];

  return {
    especiales,
    cargando: isLoading,
    error: error ? error.message : null,
    hasEspeciales: especiales.length > 0,
    refetch,
  };
};