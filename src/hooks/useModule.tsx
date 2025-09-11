import { useQuery } from "@tanstack/react-query";
import api from "@/api";

export const useModule = (userToken: string) => {
  const contextPath = import.meta.env.VITE_API_CONTEXT_PATH;
  const pageSize = 500;

  /**
   * Get all modules from the api
   * @param param0
   * @returns
   */
  const getModule = async () => {
    // Se não há token, retorna dados mockados
    if (!userToken) {
      return { data: null };
    }
    return await api(userToken).get(`${contextPath}/setup/module/all/0/${pageSize}`);
  };

  /**
   * Query function from @tanstack to retrieve the modules with infer types
   * and loading, cache and error handling.
   */
  const query = useQuery({ 
    queryKey: ["entities"], 
    queryFn: getModule, 
    gcTime: 0,
    enabled: !!userToken // Só executa se houver token
  });
  const { isLoading, error, data } = query;

  return {
    isLoading,
    error,
    data,
  };
};
