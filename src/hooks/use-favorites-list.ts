import { useState, useEffect, useCallback } from 'react';
import { getFavorites } from '@/services/favorites';
import type { Quote } from '@/services/quotes';

export function useFavoritesList() {
  const [favorites, setFavorites] = useState<Quote[]>([]);
  const [loading, setLoading] = useState(true);

  const loadFavorites = useCallback(async () => {
    try {
      setLoading(true);
      const data = await getFavorites();
      setFavorites(data);
    } catch (error) {
      console.error('Error loading favorites:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadFavorites();
  }, [loadFavorites]);

  return { favorites, loading, refetch: loadFavorites };
}
