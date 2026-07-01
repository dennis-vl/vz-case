import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Quote } from './quotes';

const FAVORITES_KEY = '@favorites';

export async function getFavorites(): Promise<Quote[]> {
  try {
    const data = await AsyncStorage.getItem(FAVORITES_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error getting favorites:', error);
    return [];
  }
}

export async function addFavorite(quote: Quote): Promise<void> {
  try {
    const favorites = await getFavorites();
    const exists = favorites.some((fav) => fav.id === quote.id);

    if (!exists) {
      favorites.push(quote);
      await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    }
  } catch (error) {
    console.error('Error adding favorite:', error);
    throw error;
  }
}

export async function removeFavorite(quoteId: number): Promise<void> {
  try {
    const favorites = await getFavorites();
    const filtered = favorites.filter((fav) => fav.id !== quoteId);
    await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(filtered));
  } catch (error) {
    console.error('Error removing favorite:', error);
    throw error;
  }
}

export async function isFavorite(quoteId: number): Promise<boolean> {
  try {
    const favorites = await getFavorites();
    return favorites.some((fav) => fav.id === quoteId);
  } catch (error) {
    console.error('Error checking favorite:', error);
    return false;
  }
}
