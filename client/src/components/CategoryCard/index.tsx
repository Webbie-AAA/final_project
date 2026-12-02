import { Pressable, StyleSheet } from 'react-native';
import { ThemedText } from '@/components/themed-text';

type CategoryCardProps = {
  name: string;
  onPress: () => void;
};

export default function CategoryCard({
  name,
  onPress,
}: CategoryCardProps) {
  return (
    <Pressable style={styles.container} onPress={onPress}>
      <ThemedText style={styles.title}>{name}</ThemedText>
      <ThemedText style={styles.title}>›</ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginBottom: 16,
    padding: 20,
    backgroundColor: 'white',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: 'blue',
    elevation: 2,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: 'black',
  },
});