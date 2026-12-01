import { Pressable, StyleSheet, useColorScheme } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Colors, Spacing } from '@/constants/theme';

type SubCategoryCardProps = {
  name: string;
  onPress: () => void;
};

export default function SubCategoryCard({
  name,
  onPress,
}: SubCategoryCardProps) {
  const scheme = useColorScheme();
  const colors = Colors[scheme === 'dark' ? 'dark' : 'light'];

  return (
    <Pressable style={styles.card} onPress={onPress}>
      <ThemedText style={styles.title}>
        {name}
      </ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '31%',
    height: 110,
    backgroundColor: '#E0F2FE',
    borderRadius: 12,
    padding: 8,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#BAE6FD',
  },
  title: {
    fontSize: 14,
    fontWeight: '500',
    color: '#082856',
    textAlign: 'center',
  },
});