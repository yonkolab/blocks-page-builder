import { useState, useEffect } from 'react';
import { listPages, Page } from '../api/pages';

export function usePageList() {
  const [pages, setPages] = useState<Page[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchPages = async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      const response = await listPages();
      
      if (response.success && response.pages) {
        setPages(response.pages);
      } else {
        setError(response.error || 'Erro ao carregar páginas');
        setPages([]);
      }
    } catch (err) {
      console.error('❌ Erro ao buscar páginas:', err);
      setError('Erro ao carregar páginas');
      setPages([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPages();
  }, []);

  const refreshPages = () => {
    fetchPages();
  };

  return { 
    pages, 
    isLoading, 
    error, 
    refreshPages 
  };
}