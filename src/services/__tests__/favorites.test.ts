import AsyncStorage from '@react-native-async-storage/async-storage';
import { getFavorites, addFavorite, removeFavorite, isFavorite } from '../favorites';
import type { Quote } from '../quotes';

describe('favorites service', () => {
  const mockQuote1: Quote = {
    id: 1,
    author: 'Test Author 1',
    body: 'Test quote body 1',
  };

  const mockQuote2: Quote = {
    id: 2,
    author: 'Test Author 2',
    body: 'Test quote body 2',
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('getFavorites', () => {
    it('should return empty array when no favorites exist', async () => {
      (AsyncStorage.getItem as jest.Mock).mockResolvedValueOnce(null);

      const result = await getFavorites();

      expect(AsyncStorage.getItem).toHaveBeenCalledWith('@favorites');
      expect(result).toEqual([]);
    });

    it('should return parsed favorites from storage', async () => {
      const favorites = [mockQuote1, mockQuote2];
      (AsyncStorage.getItem as jest.Mock).mockResolvedValueOnce(JSON.stringify(favorites));

      const result = await getFavorites();

      expect(AsyncStorage.getItem).toHaveBeenCalledWith('@favorites');
      expect(result).toEqual(favorites);
    });

    it('should return empty array on error', async () => {
      (AsyncStorage.getItem as jest.Mock).mockRejectedValueOnce(new Error('Storage error'));
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation();

      const result = await getFavorites();

      expect(result).toEqual([]);
      expect(consoleSpy).toHaveBeenCalledWith('Error getting favorites:', expect.any(Error));
      consoleSpy.mockRestore();
    });
  });

  describe('addFavorite', () => {
    it('should add a new favorite', async () => {
      (AsyncStorage.getItem as jest.Mock).mockResolvedValueOnce(null);
      (AsyncStorage.setItem as jest.Mock).mockResolvedValueOnce(undefined);

      await addFavorite(mockQuote1);

      expect(AsyncStorage.setItem).toHaveBeenCalledWith(
        '@favorites',
        JSON.stringify([mockQuote1])
      );
    });

    it('should add favorite to existing list', async () => {
      (AsyncStorage.getItem as jest.Mock).mockResolvedValueOnce(JSON.stringify([mockQuote1]));
      (AsyncStorage.setItem as jest.Mock).mockResolvedValueOnce(undefined);

      await addFavorite(mockQuote2);

      expect(AsyncStorage.setItem).toHaveBeenCalledWith(
        '@favorites',
        JSON.stringify([mockQuote1, mockQuote2])
      );
    });

    it('should not add duplicate favorite', async () => {
      (AsyncStorage.getItem as jest.Mock).mockResolvedValueOnce(JSON.stringify([mockQuote1]));

      await addFavorite(mockQuote1);

      expect(AsyncStorage.setItem).not.toHaveBeenCalled();
    });

    it('should throw error on storage failure', async () => {
      (AsyncStorage.getItem as jest.Mock).mockResolvedValueOnce(null);
      (AsyncStorage.setItem as jest.Mock).mockRejectedValueOnce(new Error('Storage error'));
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation();

      await expect(addFavorite(mockQuote1)).rejects.toThrow('Storage error');
      expect(consoleSpy).toHaveBeenCalledWith('Error adding favorite:', expect.any(Error));
      consoleSpy.mockRestore();
    });
  });

  describe('removeFavorite', () => {
    it('should remove favorite by id', async () => {
      const favorites = [mockQuote1, mockQuote2];
      (AsyncStorage.getItem as jest.Mock).mockResolvedValueOnce(JSON.stringify(favorites));
      (AsyncStorage.setItem as jest.Mock).mockResolvedValueOnce(undefined);

      await removeFavorite(1);

      expect(AsyncStorage.setItem).toHaveBeenCalledWith(
        '@favorites',
        JSON.stringify([mockQuote2])
      );
    });

    it('should handle removing non-existent favorite', async () => {
      (AsyncStorage.getItem as jest.Mock).mockResolvedValueOnce(JSON.stringify([mockQuote1]));
      (AsyncStorage.setItem as jest.Mock).mockResolvedValueOnce(undefined);

      await removeFavorite(999);

      expect(AsyncStorage.setItem).toHaveBeenCalledWith(
        '@favorites',
        JSON.stringify([mockQuote1])
      );
    });

    it('should throw error on storage failure', async () => {
      (AsyncStorage.getItem as jest.Mock).mockResolvedValueOnce(JSON.stringify([mockQuote1]));
      (AsyncStorage.setItem as jest.Mock).mockRejectedValueOnce(new Error('Storage error'));
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation();

      await expect(removeFavorite(1)).rejects.toThrow('Storage error');
      expect(consoleSpy).toHaveBeenCalledWith('Error removing favorite:', expect.any(Error));
      consoleSpy.mockRestore();
    });
  });

  describe('isFavorite', () => {
    it('should return true if quote is favorite', async () => {
      (AsyncStorage.getItem as jest.Mock).mockResolvedValueOnce(
        JSON.stringify([mockQuote1, mockQuote2])
      );

      const result = await isFavorite(1);

      expect(result).toBe(true);
    });

    it('should return false if quote is not favorite', async () => {
      (AsyncStorage.getItem as jest.Mock).mockResolvedValueOnce(JSON.stringify([mockQuote1]));

      const result = await isFavorite(2);

      expect(result).toBe(false);
    });

    it('should return false when no favorites exist', async () => {
      (AsyncStorage.getItem as jest.Mock).mockResolvedValueOnce(null);

      const result = await isFavorite(1);

      expect(result).toBe(false);
    });

    it('should return false on error', async () => {
      (AsyncStorage.getItem as jest.Mock).mockRejectedValueOnce(new Error('Storage error'));
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation();

      const result = await isFavorite(1);

      expect(result).toBe(false);
      expect(consoleSpy).toHaveBeenCalledWith('Error getting favorites:', expect.any(Error));
      consoleSpy.mockRestore();
    });
  });
});
