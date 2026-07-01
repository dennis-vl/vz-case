import { StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useFavorite } from '@/hooks/use-favorites';
import { useTheme } from '@/hooks/use-theme';

interface QuoteDisplayProps {
  body: string;
  author: string;
  id: number;
}

export function QuoteDisplay({ body, author, id }: QuoteDisplayProps) {
  const { isLiked, toggleFavorite } = useFavorite(id);
  const theme = useTheme();

  const handleLike = () => {
    toggleFavorite({ id, body, author });
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="quote">"{body}"</ThemedText>
      <ThemedText type="author">— {author}</ThemedText>
      <Pressable onPress={handleLike} style={styles.likeButton}>
        <Ionicons
          name={isLiked ? 'heart' : 'heart-outline'}
          size={32}
          color={isLiked ? '#ff6b6b' : theme.text}
        />
      </Pressable>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: Spacing.four,
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  likeButton: {
    marginTop: Spacing.two,
    padding: Spacing.two,
  },
});
