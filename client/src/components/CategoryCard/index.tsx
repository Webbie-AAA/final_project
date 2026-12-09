import { View, StyleSheet, ScrollView, useWindowDimensions,Alert } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import SubCategoryCard from '@/components/SubCategoryCard';
import { router } from 'expo-router';
import OptionsMenu from '@/components/OptionsMenu';
import EditNameModal from '../EditNameModal';
import { useState } from 'react';
import { useTheme } from 'react-native-paper';


type SubCategory = {
  subcategory_id: number;
  name: string;
};

type CategoryCardProps = {
  categoryId: number;
  name: string;
  subcategories: SubCategory[];
  onUpdate: (categoryId: number, newName: string) => void;
  onDelete: (categoryId: number) => void;
};


export default function CategoryCard({
  categoryId,
  name,
  subcategories,
  onUpdate,
  onDelete
}: CategoryCardProps) {
  const [editVisible, setEditVisible] = useState(false);

  const { width } = useWindowDimensions();
  const pageWidth = width - 58;
  const cardWidth = (pageWidth - 12) / 2;
  const [activeIndex, setActiveIndex] = useState(0);
  const theme = useTheme().colors

  function confirmDelete() {
  Alert.alert(
    'Delete category',
    `Are you sure you want to delete "${name}"?`,
    [
      {
        text: 'Cancel',
        style: 'cancel'
      },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => onDelete(categoryId)
      }
    ]
  );
}

  return (
    <View style={[styles.container, { backgroundColor: theme.surface, borderColor: theme.outlineVariant }]}>
      <View style={styles.header}>
        <ThemedText style={[styles.title, { color: theme.onSurface }]}>
          {name}
        </ThemedText>

        <OptionsMenu
          onEdit={() => setEditVisible(true)}
          onDelete={confirmDelete}
        />
      </View>

      <ScrollView
        horizontal
        snapToInterval={cardWidth + 12}
        decelerationRate="fast"
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.subcategories}
        onScroll={(event) => {
          const scrollPosition = event.nativeEvent.contentOffset.x;
          const index = Math.round(scrollPosition / (cardWidth + 12));

          setActiveIndex(index);
        }}
        scrollEventThrottle={16}
      >
        {subcategories.map((subcategory) => (
          <SubCategoryCard
            key={subcategory.subcategory_id}
            name={subcategory.name}
            onPress={() => router.push({
              pathname: '/subcategory/[id]',
              params: {
                id: subcategory.subcategory_id,
                name: subcategory.name,
                categoryName: name
              }
            })}
          />
        ))}
      </ScrollView>
      
      {subcategories.length > 2 && (
        <View style={styles.pagination}>
          {subcategories.slice(0, -1).map((subcategory, index) => (
            <View
              key={subcategory.subcategory_id}
              style={[
                styles.dot,
                activeIndex === index && styles.activeDot
              ]}
            />
          ))}
        </View>
      )}

      <EditNameModal
        visible={editVisible}
        name={name}
        onClose={() => setEditVisible(false)}
        onSave={(newName) => {
          onUpdate(categoryId, newName);
          setEditVisible(false);
        }}
      />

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
  gap: 12,
  },
  pagination: {
  flexDirection: 'row',
  justifyContent: 'center',
  alignItems: 'center',
  gap: 6,
  marginTop: 12,
  },
  dot: {
  width: 6,
  height: 6,
  borderRadius: 3,
  backgroundColor: '#D1D5DB',
  },
  activeDot: {
    width: 18,
    backgroundColor: '#6B7280',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
});