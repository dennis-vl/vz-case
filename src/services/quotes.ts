const API_BASE_URL = 'https://favqs.com/api';
const API_TOKEN = process.env.EXPO_PUBLIC_FAVQS_API_TOKEN;

export interface Quote {
  id: number;
  author: string;
  body: string;
}

export interface QotdResponse {
  qotd_date: string;
  quote: Quote;
}

export interface QuotesResponse {
  page: number;
  last_page: boolean;
  quotes: Quote[];
}

export interface FetchQuotesOptions {
  filter?: string;
  page?: number;
}

export async function fetchQuoteOfTheDay(): Promise<QotdResponse> {
  const response = await fetch(`${API_BASE_URL}/qotd`);

  if (!response.ok) {
    throw new Error(`Failed to fetch quote: ${response.statusText}`);
  }

  return response.json();
}

export async function fetchQuotes(options?: FetchQuotesOptions): Promise<QuotesResponse> {
  const params = new URLSearchParams();

  if (options?.filter) {
    params.append('filter', options.filter);
  }

  if (options?.page) {
    params.append('page', options.page.toString());
  }

  const url = `${API_BASE_URL}/quotes${params.toString() ? `?${params.toString()}` : ''}`;
  const response = await fetch(url, {
    headers: {
      'Authorization': `Token token="${API_TOKEN}"`,
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch quotes: ${response.statusText}`);
  }

  return response.json();
}
