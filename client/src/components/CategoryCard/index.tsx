import { View, StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import SubCategoryCard from '../SubCategoryCard';

type SubCategory = {
  id: number;
  name: string;
};

type CategoryCardProps = {
  name: string;
  subcategories: SubCategory[];
};

export default function CategoryCard({
  name,
  subcategories,
}: CategoryCardProps) {
  return (
    <View style={styles.container}>
      <ThemedText type="default" style={styles.title}>
        {name}
      </ThemedText>

      <View style={styles.cardContainer}>
        {subcategories.map((subcategory) => (
          <SubCategoryCard
            key={subcategory.id}
            name={subcategory.name}
            onPress={() => console.log(subcategory.id)}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginBottom: 24,
    gap: 12,
  },
  title: {
    fontSize: 22,
    fontWeight: '600',
    color: '#1E293B',
    textAlign: 'left',
  },
  cardContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
});