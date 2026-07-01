import { fetchQuoteOfTheDay, fetchQuotes } from '../quotes';

describe('quotes service', () => {
  const mockApiToken = 'your_api_token_here';

  beforeEach(() => {
    (global.fetch as jest.Mock).mockClear();
    process.env.EXPO_PUBLIC_FAVQS_API_TOKEN = mockApiToken;
  });

  describe('fetchQuoteOfTheDay', () => {
    it('should fetch quote of the day successfully', async () => {
      const mockResponse = {
        qotd_date: '2024-01-01',
        quote: {
          id: 1,
          author: 'Test Author',
          body: 'Test quote body',
        },
      };

      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockResponse,
      });

      const result = await fetchQuoteOfTheDay();

      expect(global.fetch).toHaveBeenCalledWith('https://favqs.com/api/qotd');
      expect(result).toEqual(mockResponse);
    });

    it('should throw error when fetch fails', async () => {
      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: false,
        statusText: 'Not Found',
      });

      await expect(fetchQuoteOfTheDay()).rejects.toThrow('Failed to fetch quote: Not Found');
    });

    it('should throw error when network request fails', async () => {
      (global.fetch as jest.Mock).mockRejectedValueOnce(new Error('Network error'));

      await expect(fetchQuoteOfTheDay()).rejects.toThrow('Network error');
    });
  });

  describe('fetchQuotes', () => {
    it('should fetch quotes without options', async () => {
      const mockResponse = {
        page: 1,
        last_page: false,
        quotes: [
          {
            id: 1,
            author: 'Author 1',
            body: 'Quote 1',
          },
          {
            id: 2,
            author: 'Author 2',
            body: 'Quote 2',
          },
        ],
      };

      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockResponse,
      });

      const result = await fetchQuotes();

      expect(global.fetch).toHaveBeenCalledWith(
        'https://favqs.com/api/quotes',
        expect.objectContaining({
          headers: {
            Authorization: 'Token token="your_api_token_here"',
          },
        })
      );
      expect(result).toEqual(mockResponse);
    });

    it('should fetch quotes with filter option', async () => {
      const mockResponse = {
        page: 1,
        last_page: false,
        quotes: [],
      };

      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockResponse,
      });

      await fetchQuotes({ filter: 'motivation' });

      expect(global.fetch).toHaveBeenCalledWith(
        'https://favqs.com/api/quotes?filter=motivation',
        expect.objectContaining({
          headers: {
            Authorization: 'Token token="your_api_token_here"',
          },
        })
      );
    });

    it('should fetch quotes with page option', async () => {
      const mockResponse = {
        page: 2,
        last_page: false,
        quotes: [],
      };

      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockResponse,
      });

      await fetchQuotes({ page: 2 });

      expect(global.fetch).toHaveBeenCalledWith(
        'https://favqs.com/api/quotes?page=2',
        expect.objectContaining({
          headers: {
            Authorization: 'Token token="your_api_token_here"',
          },
        })
      );
    });

    it('should fetch quotes with both filter and page options', async () => {
      const mockResponse = {
        page: 3,
        last_page: true,
        quotes: [],
      };

      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockResponse,
      });

      await fetchQuotes({ filter: 'success', page: 3 });

      expect(global.fetch).toHaveBeenCalledWith(
        'https://favqs.com/api/quotes?filter=success&page=3',
        expect.objectContaining({
          headers: {
            Authorization: 'Token token="your_api_token_here"',
          },
        })
      );
    });

    it('should throw error when fetch fails', async () => {
      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: false,
        statusText: 'Unauthorized',
      });

      await expect(fetchQuotes()).rejects.toThrow('Failed to fetch quotes: Unauthorized');
    });

    it('should throw error when network request fails', async () => {
      (global.fetch as jest.Mock).mockRejectedValueOnce(new Error('Network error'));

      await expect(fetchQuotes()).rejects.toThrow('Network error');
    });

    it('should include authorization header in all requests', async () => {
      const mockResponse = {
        page: 1,
        last_page: false,
        quotes: [],
      };

      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockResponse,
      });

      await fetchQuotes();

      expect(global.fetch).toHaveBeenCalledWith(
        expect.any(String),
        expect.objectContaining({
          headers: expect.objectContaining({
            Authorization: expect.stringContaining('Token token='),
          }),
        })
      );
    });
  });
});
