import { useQuery } from "@tanstack/react-query";
import ApiClient from "@/api/client";

export const useModule = (userToken: string) => {
  const contextPath = import.meta.env.VITE_API_CONTEXT_PATH;
  const pageSize = 500;

  /**
   * Get all modules from the api using native fetch
   * @returns Promise with API response
   */
  const getModule = async () => {
    // If no token, return mock data
    if (!userToken) {
      return { data: null };
    }
    
    const apiClient = ApiClient.create(userToken);
    return await apiClient.get(`${contextPath}/setup/module/all/0/${pageSize}`);
  };

  /**
   * Query function from @tanstack to retrieve the modules with infer types
   * and loading, cache and error handling.
   */
  const query = useQuery({ 
    queryKey: ["entities"], 
    queryFn: getModule, 
    gcTime: 0,
    enabled: !!userToken // Only execute if there's a token
  });
  const { isLoading, error, data } = query;

  return {
    isLoading,
    error,
    data,
  };
};
