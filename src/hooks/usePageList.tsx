import { useQuery } from '@tanstack/react-query';
import { listPages } from '../api/pages';
import { Page } from '../database/database';

export function usePageList() {
  /**
   * Fetch pages using TanStack Query for better caching and state management
   */
  const query = useQuery({
    queryKey: ['pages'],
    queryFn: listPages,
    staleTime: 5 * 60 * 1000, // Consider data stale after 5 minutes
    gcTime: 10 * 60 * 1000, // Keep in cache for 10 minutes
  });

  const { data: response, isLoading, error, refetch } = query;

  // Extract pages from response or default to empty array
  const pages: Page[] = response?.success && response.pages ? response.pages : [];
  
  // Extract error message
  const errorMessage = response?.success === false 
    ? response.error || 'Error loading pages'
    : error?.message || null;

  const refreshPages = () => {
    refetch();
  };

  return { 
    pages, 
    isLoading, 
    error: errorMessage, 
    refreshPages 
  };
}