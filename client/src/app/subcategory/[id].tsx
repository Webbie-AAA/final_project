import { ScrollView, StyleSheet, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState, useEffect } from 'react';
import { Stack, useLocalSearchParams,useRouter } from 'expo-router';
import { getTasks } from '@/services/taskService';
import TaskCard from '@/components/TaskCard';
import EditNameModal from '@/components/EditNameModal';
import OptionsMenu from '@/components/OptionsMenu';
import { updateSubcategory,deleteSubcategory } from '@/services/subcategoryService';

type Duration = {
  hours?: number;
  minutes?: number;
  seconds?: number;
};

type Task = {
  task_id: number;
  user_id: number;
  subcategory_id: number;
  title: string;
  average_time: Duration | null;
  last_time: Duration | null;
  last_date: string | null;
  last_completion: number | null;
};

export default function TaskScreen() {
  const { id, name, categoryName } = useLocalSearchParams<{
    id: string;
    name: string;
    categoryName: string;
  }>();

  const [tasks, setTasks] = useState<Task[]>([]);
  const [editVisible, setEditVisible] = useState(false);
  const [subcategoryName, setSubcategoryName] = useState(name);
  const router = useRouter();

  useEffect(() => {
    getTasks(id)
      .then(data => setTasks(data))
      .catch(error => console.error(error));
  }, [id]);

  async function handleUpdateSubcategory(newName: string) {
    try {
      await updateSubcategory(id, newName);

      setSubcategoryName(newName);
      setEditVisible(false);

    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Failed to update subcategory');
    }
  }

  async function handleDeleteSubcategory() {
    try {
      await deleteSubcategory(id);

      router.back();

    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Failed to delete subcategory');
    }
  }



  function confirmDelete() {
    Alert.alert(
      'Delete subcategory',
      `Are you sure you want to delete "${subcategoryName}"?`,
      [
        {
          text: 'Cancel',
          style: 'cancel'
        },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: handleDeleteSubcategory
        }
      ]
    );
  }
  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <Stack.Screen
        options={{
          title: subcategoryName,
          headerRight: () => (
            <OptionsMenu
              onEdit={() => setEditVisible(true)}
              onDelete={confirmDelete}
            />
          ),
        }}
      />

      <ScrollView>
        {tasks.map((task) => (
          <TaskCard
            key={task.task_id}
            title={task.title}
            averageTime={task.average_time}
            lastTime={task.last_time}
            lastDate={task.last_date}
            lastCompletion={task.last_completion}
            onPress={() => router.push({
                pathname: '/timer',
                params: {
                  task_id: String(task.task_id),
                  task_title: task.title,
                  average_time: JSON.stringify(task.average_time),
                  subcategory_name: subcategoryName,
                  category_name: categoryName,
                }
            })}
          />
        ))}
      </ScrollView>

      <EditNameModal
        visible={editVisible}
        name={subcategoryName}
        onClose={() => setEditVisible(false)}
        onSave={handleUpdateSubcategory}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
});
