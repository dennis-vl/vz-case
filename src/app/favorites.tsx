import { useRouter, useFocusEffect } from 'expo-router';
import { Pressable, StyleSheet, ActivityIndicator, FlatList, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useCallback } from 'react';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useFavoritesList } from '@/hooks/use-favorites-list';
import { removeFavorite } from '@/services/favorites';
import type { Quote } from '@/services/quotes';

export default function Favorites() {
  const safeAreaInsets = useSafeAreaInsets();
  const insets = {
    ...safeAreaInsets,
    bottom: safeAreaInsets.bottom + BottomTabInset + Spacing.three,
  };
  const theme = useTheme();
  const { favorites, loading, refetch } = useFavoritesList();

  useFocusEffect(
    useCallback(() => {
      refetch();
    }, [refetch])
  );

  const handleRemoveFavorite = async (quoteId: number) => {
    await removeFavorite(quoteId);
    refetch();
  };

  const renderQuoteItem = ({ item }: { item: Quote }) => (
      <ThemedView style={styles.quoteContent}>
        <ThemedView style={styles.quoteTextContainer}>
          <ThemedText numberOfLines={2} style={styles.quoteBody}>
            "{item.body}"
          </ThemedText>
          <ThemedText style={styles.quoteAuthor}>— {item.author}</ThemedText>
        </ThemedView>
        <Pressable
          onPress={() => handleRemoveFavorite(item.id)}
          style={styles.heartButton}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
          <Ionicons name="heart" size={24} color="#ff6b6b" />
        </Pressable>
      </ThemedView>
  );

  return (
    <ThemedView style={styles.container}>
      {loading && (
        <ThemedView style={styles.centerContainer}>
          <ActivityIndicator size="large" color={theme.text} />
        </ThemedView>
      )}

      {!loading && favorites.length === 0 && (
        <ThemedView style={styles.centerContainer}>
          <Ionicons name="heart-outline" size={64} color={theme.text} style={styles.emptyIcon} />
          <ThemedText style={styles.emptyText}>No favorites yet</ThemedText>
          <ThemedText style={styles.emptySubtext}>
            Tap the heart icon on any quote to save it here
          </ThemedText>
        </ThemedView>
      )}

      {!loading && favorites.length > 0 && (
        <FlatList
          data={favorites}
          renderItem={renderQuoteItem}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={{
            paddingBottom: insets.bottom,
            paddingHorizontal: Spacing.four,
          }}
          ItemSeparatorComponent={() => (
            <View style={[styles.separator, { backgroundColor: theme.text, opacity: 0.1 }]} />
          )}
        />
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: Spacing.three,
    paddingHorizontal: Spacing.four,
  },
  quoteContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    backgroundColor: 'transparent',
  },
  quoteTextContainer: {
    marginVertical: Spacing.three,
    flex: 1,
    gap: Spacing.one,
    backgroundColor: 'transparent',
  },
  quoteBody: {
    fontSize: 16,
  },
  quoteAuthor: {
    fontSize: 14,
    opacity: 0.6,
  },
  heartButton: {
    padding: Spacing.two,
  },
  separator: {
    height: StyleSheet.hairlineWidth,
  },
  pressed: {
    opacity: 0.5,
  },
  emptyIcon: {
    opacity: 0.3,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
  },
  emptySubtext: {
    fontSize: 14,
    opacity: 0.6,
    textAlign: 'center',
  },
});