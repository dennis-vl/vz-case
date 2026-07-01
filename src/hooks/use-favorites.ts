import { useState, useEffect } from 'react';
import { addFavorite, removeFavorite, isFavorite } from '@/services/favorites';
import type { Quote } from '@/services/quotes';

export function useFavorite(quoteId: number) {
  const [isLiked, setIsLiked] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkFavoriteStatus();
  }, [quoteId]);

  const checkFavoriteStatus = async () => {
    try {
      const liked = await isFavorite(quoteId);
      setIsLiked(liked);
    } catch (error) {
      console.error('Error checking favorite status:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleFavorite = async (quote: Quote) => {
    try {
      if (isLiked) {
        await removeFavorite(quoteId);
        setIsLiked(false);
      } else {
        await addFavorite(quote);
        setIsLiked(true);
      }
    } catch (error) {
      console.error('Error toggling favorite:', error);
    }
  };

  return { isLiked, loading, toggleFavorite };
}
