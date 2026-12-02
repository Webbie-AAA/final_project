import { ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState, useEffect } from 'react';
import { Stack, router, useLocalSearchParams } from 'expo-router';
import { getSubcategories } from '@/services/subcategoryService';
import SubCategoryCard from '@/components/SubCategoryCard';

type SubCategory = {
  subcategory_id: number;
  category_id: number;
  user_id: number;
  name: string;
};

export default function SubCategoryScreen() {
  const { id, name } = useLocalSearchParams<{
    id: string;
    name: string;
  }>();

  const [subcategories, setSubcategories] = useState<SubCategory[]>([]);

  useEffect(() => {
    getSubcategories(id)
      .then(data => setSubcategories(data))
      .catch(error => console.error(error));
  }, [id]);

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <Stack.Screen options={{ title: name }} />

      <ScrollView>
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
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
});