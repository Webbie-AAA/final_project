import { View, StyleSheet,Pressable } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import SubCategoryCard from '@/components/SubCategoryCard';
import { router } from 'expo-router';
import OptionsMenu from '@/components/OptionsMenu';

type SubCategory = {
  subcategory_id: number;
  name: string;
};

type CategoryCardProps = {
  name: string;
  subcategories: SubCategory[];
};

export default function CategoryCard({name, subcategories,}: CategoryCardProps) {

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <ThemedText style={styles.title}>
          {name}
        </ThemedText>

        <OptionsMenu
          onEdit={() => console.log('Edit', name)}
          onDelete={() => console.log('Delete', name)}
        />
      </View>

      <View style={styles.subcategories}>
        {subcategories.map((subcategory) => (
          <SubCategoryCard
            key={subcategory.subcategory_id}
            name={subcategory.name}
            onPress={() =>
              router.push({
                pathname: '/subcategory/[id]',
                params: {
                  id: subcategory.subcategory_id,
                  name: subcategory.name,
                },
              })
            }
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#D0D0D0',
    padding: 12,
    marginBottom: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: 'black',
    marginBottom: 16,
  },
  subcategories: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
});