import { Pressable, StyleSheet } from 'react-native';
import { ThemedText } from '@/components/themed-text';

type SubCategoryCardProps = {
  name: string;
  onPress: () => void;
};

export default function SubCategoryCard({
  name,
  onPress,
}: SubCategoryCardProps) {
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
    marginBottom: 12,
    padding: 16,
    backgroundColor: 'white',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: 'black',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  title: {
    fontSize: 18,
    fontWeight: '500',
    color: 'black',
  },
});