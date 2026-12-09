import { ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CategoryCard from '../../components/CategoryCard';
import { getSubcategories } from '@/services/subcategoryService';
import { useState, useEffect, useContext,useCallback } from 'react';
import { UserContext } from '@/contexts/UserContext';
import { getCategories, updateCategory,deleteCategory } from '@/services/categoryService';
import { Alert } from 'react-native';
import { useFocusEffect } from 'expo-router';
import Header from '@/components/Header';
import {useTheme} from "react-native-paper"

type SubCategory = {
  subcategory_id: number;
  category_id: number;
  user_id: number;
  name: string;
};

type Category = {
  category_id: number;
  user_id: number;
  name: string;
  subcategories: SubCategory[];
};

export default function HomeScreen() {
   const theme = useTheme().colors
  const { user } = useContext(UserContext);

  const [categories, setCategories] = useState<Category[]>([]);

  useFocusEffect(
  useCallback(() => {
    async function loadCategories() {
      try {
        const data = await getCategories();
        const categoriesWithSubcategories = [];

        for (let i = 0; i < data.length; i++) {
          const category = data[i];

          const subcategories = await getSubcategories(
            String(category.category_id)
          );

          categoriesWithSubcategories.push({
            ...category,
            subcategories: subcategories
          });
        }

        setCategories(categoriesWithSubcategories);

      } catch (error) {
        console.error(error);
      }
    }

    loadCategories();
  }, [])
);


  async function handleUpdateCategory(categoryId: number, newName: string) {
 
    try {
    await updateCategory(categoryId, newName);

    setCategories(categories.map(category => {
      if (category.category_id === categoryId) {

        return { ...category, name: newName };
      }

      return category;
      }));

      } catch (error) {
        console.error(error);
        Alert.alert('Error', 'Failed to update category');
      }
    }

    async function handleDeleteCategory(categoryId: number) {
      try {
        await deleteCategory(categoryId);

        setCategories(categories.filter(category =>
          category.category_id !== categoryId
        ));

      } catch (error) {
        console.error(error);
        Alert.alert('Error', 'Failed to delete category');
      }
    }


  
    return (
        <SafeAreaView
            style={[
                styles.container,
                { backgroundColor: theme.background }
            ]}
        >
            <Header />

            <ScrollView
                style={{ backgroundColor: theme.background }}
                showsVerticalScrollIndicator={false}
            >
                {categories.map(category => (
                    <CategoryCard
                        key={category.category_id}
                        categoryId={category.category_id}
                        name={category.name}
                        subcategories={category.subcategories}
                        onUpdate={handleUpdateCategory}
                        onDelete={handleDeleteCategory}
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