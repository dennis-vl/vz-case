import { useState, useEffect } from 'react';
import { fetchQuotes, type QuotesResponse, type FetchQuotesOptions } from '@/services/quotes';

export function useQuotes(options?: FetchQuotesOptions) {
  const [data, setData] = useState<QuotesResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function loadQuotes() {
      try {
        setLoading(true);
        setError(null);
        const quotes = await fetchQuotes(options);
        if (isMounted) {
          setData(quotes);
        }
      } catch (err) {
        if (isMounted) {
          setError(err instanceof Error ? err : new Error('Failed to fetch quotes'));
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadQuotes();

    return () => {
      isMounted = false;
    };
  }, [options?.filter, options?.page]);

  const refetch = async () => {
    try {
      setLoading(true);
      setError(null);
      const quotes = await fetchQuotes(options);
      setData(quotes);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to fetch quotes'));
    } finally {
      setLoading(false);
    }
  };

  return { data, loading, error, refetch };
}
