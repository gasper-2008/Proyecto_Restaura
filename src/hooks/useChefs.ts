import { useQuery } from "@tanstack/react-query";
import { fetchChefs } from "../services/chefs.service";

export const useChefs = () => {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["chefs"],
    queryFn: ({ signal }) => fetchChefs(signal),
  });

  const chefs = Array.isArray(data) ? data : [];

  return {
    chefs,
    cargando: isLoading,
    error: error ? error.message : null,
    hasChefs: chefs.length > 0,
    refetch,
  };
};