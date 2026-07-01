import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, ActivityIndicator, FlatList, View, TextInput } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useQuotes } from '@/hooks/use-quotes';
import type { Quote } from '@/services/quotes';

export default function Search() {
  const safeAreaInsets = useSafeAreaInsets();
  const insets = {
    ...safeAreaInsets,
    bottom: safeAreaInsets.bottom + BottomTabInset + Spacing.three,
  };
  const theme = useTheme();
  const [searchText, setSearchText] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const { data, loading, error, refetch } = useQuotes({ filter: searchQuery });
  const router = useRouter();

  const handleSearchChange = (text: string) => {
    setSearchText(text);
    if (text.length >= 3 || text.length === 0) {
      setSearchQuery(text);
    }
  };

  const renderQuoteItem = ({ item }: { item: Quote }) => (
    <Pressable
      onPress={() => router.push({
        pathname: '/search/detail',
        params: {
          id: item.id,
          body: item.body,
          author: item.author,
        },
      })}
      style={({ pressed }) => [
        pressed && styles.pressed,
      ]}>
      <ThemedView style={styles.quoteContent}>
        <ThemedView style={styles.quoteTextContainer}>
          <ThemedText numberOfLines={2} style={styles.quoteBody}>
            "{item.body}"
          </ThemedText>
          <ThemedText style={styles.quoteAuthor}>— {item.author}</ThemedText>
        </ThemedView>
        <Ionicons name="chevron-forward" size={20} color={theme.text} style={styles.chevron} />
      </ThemedView>
    </Pressable>
  );

  return (
    <ThemedView style={styles.container}>
      <ThemedView style={styles.searchContainer}>
        <View style={[styles.searchInputWrapper, { backgroundColor: theme.backgroundElement }]}>
          <Ionicons name="search" size={20} color={theme.text} style={styles.searchIcon} />
          <TextInput
            style={[styles.searchInput, { color: theme.text }]}
            placeholder="Search quotes... (min 3 chars)"
            placeholderTextColor={theme.text + '60'}
            value={searchText}
            onChangeText={handleSearchChange}
            returnKeyType="search"
          />
          {searchText.length > 0 && (
            <Pressable onPress={() => {
              setSearchText('');
              setSearchQuery('');
            }}>
              <Ionicons name="close-circle" size={20} color={theme.text} style={styles.clearIcon} />
            </Pressable>
          )}
        </View>
      </ThemedView>

      {loading && (
        <ThemedView style={styles.centerContainer}>
          <ActivityIndicator size="large" color={theme.text} />
        </ThemedView>
      )}

      {error && (
        <ThemedView style={styles.centerContainer}>
          <ThemedText style={styles.error}>Failed to load quotes</ThemedText>
          <Pressable
            onPress={refetch}
            style={{ ...styles.retryButton, backgroundColor: theme.backgroundElement }}>
            <ThemedText>Retry</ThemedText>
          </Pressable>
        </ThemedView>
      )}

      {data && !loading && (
        <FlatList
          data={data.quotes}
          renderItem={renderQuoteItem}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={{
            paddingBottom: insets.bottom,
            paddingHorizontal: Spacing.four,
          }}
          ItemSeparatorComponent={() => (
            <View style={[styles.separator]} />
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
  searchContainer: {
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.three,
    backgroundColor: 'transparent',
  },
  searchInputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: Spacing.three,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
  },
  searchIcon: {
    opacity: 0.5,
    marginRight: Spacing.two,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    paddingVertical: Spacing.two,
  },
  clearIcon: {
    opacity: 0.5,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: Spacing.three,
    paddingHorizontal: Spacing.four,
  },
  separator: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    backgroundColor: '#000',
    opacity: 0.3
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
  chevron: {
    opacity: 0.3,
  },
  pressed: {
    opacity: 0.1,
  },
  error: {
    textAlign: 'center',
    color: '#ff6b6b',
  },
  retryButton: {
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.two,
    borderRadius: Spacing.three,
  },
});
