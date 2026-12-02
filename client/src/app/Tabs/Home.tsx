import { ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import CategoryCard from "../../components/CategoryCard";
import { getCategories } from "@/services/categoryService";
import { useState,useEffect } from "react";
import { router } from "expo-router";

export default function HomeScreen() {
  type Category = {
  category_id: number;
  user_id: number;
  name: string;
  };

  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    getCategories()
      .then(data => setCategories(data))
      .catch(error => console.error(error));
  }, []);


  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        {categories.map((category) => (
          <CategoryCard
            key={category.category_id}
            name={category.name}
            onPress={() =>
              router.push({
                pathname: '/category/[id]',
                params: {
                  id: category.category_id,
                  name: category.name,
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