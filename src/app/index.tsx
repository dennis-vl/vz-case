import { StyleSheet, ActivityIndicator, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { QuoteDisplay } from '@/components/quote-display';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { useQuoteOfTheDay } from '@/hooks/use-quote-of-the-day';
import { useTheme } from '@/hooks/use-theme';

export default function Index() {
  const { data, loading, error, refetch } = useQuoteOfTheDay();
  const theme = useTheme();

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ThemedView style={styles.heroSection}>
          {loading && <ActivityIndicator size="large" color={theme.text} />}

          {error && (
            <>
              <ThemedText style={styles.error}>Failed to load quote</ThemedText>
              <Pressable
                onPress={refetch}
                style={{ ...styles.retryButton, backgroundColor: theme.backgroundElement }}>
                <ThemedText>Retry</ThemedText>
              </Pressable>
            </>
          )}

          {data && !loading && (
            <QuoteDisplay body={data.quote.body} author={data.quote.author} id={data.quote.id} />
          )}
        </ThemedView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    flexDirection: 'row',
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: Spacing.four,
    alignItems: 'center',
    gap: Spacing.three,
    paddingBottom: BottomTabInset + Spacing.three,
    maxWidth: MaxContentWidth,
  },
  heroSection: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    paddingHorizontal: Spacing.four,
    gap: Spacing.four,
  },
  title: {
    textAlign: 'center',
  },
  code: {
    textTransform: 'uppercase',
  },
  stepContainer: {
    gap: Spacing.three,
    alignSelf: 'stretch',
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.four,
    borderRadius: Spacing.four,
  },
  error: {
    textAlign: 'center',
    color: '#ff6b6b',
  },
  retryButton: {
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.two,
    borderRadius: Spacing.three,
    marginTop: Spacing.two,
  },
});
