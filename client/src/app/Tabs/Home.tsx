import { ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import CategoryCard from "../../components/CategoryCard";

export default function HomeScreen() {
  const categories = [
    {
      id: 1,
      name: "Cleaning",
      subcategories: [
        { id: 1, name: "Kitchen" },
        { id: 2, name: "Living Room" },
        { id: 3, name: "Bedroom" },
      ],
    },
    {
      id: 2,
      name: "Organising",
      subcategories: [
        { id: 4, name: "Wardrobe" },
        { id: 5, name: "Desk" },
      ],
    },
    {
      id: 3,
      name: "General",
      subcategories: [
        { id: 6, name: "Shopping" },
        { id: 7, name: "Laundry" },
      ],
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        {categories.map((category) => (
          <CategoryCard
            key={category.id}
            name={category.name}
            subcategories={category.subcategories}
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