import { Pressable, StyleSheet } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import {useTheme} from 'react-native-paper'
type SubCategoryCardProps = {
  name: string;
  width: number;
  onPress: () => void;
};

export default function SubCategoryCard({
  name,
  width,
  onPress,
}: SubCategoryCardProps) {
  const theme = useTheme()
  return (
    <Pressable
      style={[styles.container, { width }, {backgroundColor: theme.colors.secondary}]}
      onPress={onPress}
    >
      <ThemedText style={styles.title}>
        {name}
      </ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 120,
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