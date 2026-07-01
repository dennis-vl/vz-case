import { useState, useEffect } from 'react';
import { fetchQuoteOfTheDay, type QotdResponse } from '@/services/quotes';

export function useQuoteOfTheDay() {
  const [data, setData] = useState<QotdResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function loadQuote() {
      try {
        setLoading(true);
        setError(null);
        const quote = await fetchQuoteOfTheDay();
        if (isMounted) {
          setData(quote);
        }
      } catch (err) {
        if (isMounted) {
          setError(err instanceof Error ? err : new Error('Failed to fetch quote'));
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadQuote();

    return () => {
      isMounted = false;
    };
  }, []);

  const refetch = async () => {
    try {
      setLoading(true);
      setError(null);
      const quote = await fetchQuoteOfTheDay();
      setData(quote);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to fetch quote'));
    } finally {
      setLoading(false);
    }
  };

  return { data, loading, error, refetch };
}
