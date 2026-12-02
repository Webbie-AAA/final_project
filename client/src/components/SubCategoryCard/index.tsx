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
      <ThemedText style={styles.title}>
        {name}
      </ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexBasis: '30%',
    flexGrow: 1,
    minHeight: 90,
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#D0D0D0',
    padding: 10,
  },
  title: {
    fontSize: 14,
    fontWeight: '500',
    color: 'black',
  },
});