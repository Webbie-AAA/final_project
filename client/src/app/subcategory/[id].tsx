import { ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState, useEffect } from 'react';
import { Stack, useLocalSearchParams } from 'expo-router';
import { getTasks } from '@/services/taskService';
import TaskCard from '@/components/TaskCard';
import EditNameModal from '@/components/EditNameModal';
import { updateSubcategory } from '@/services/subcategoryService';
import { Alert } from 'react-native';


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
  const { id, name } = useLocalSearchParams<{
    id: string;
    name: string;
  }>();

  const [tasks, setTasks] = useState<Task[]>([]);
  const [editVisible, setEditVisible] = useState(false);
  const [subcategoryName, setSubcategoryName] = useState(name);

  useEffect(() => {
    getTasks(id)
      .then(data => setTasks(data))
      .catch(error => console.error(error));
  }, [id]);

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <Stack.Screen options={{ title: name }} />

      <ScrollView>

        {tasks.map((task) => (
            <TaskCard
                key={task.task_id}
                title={task.title}
                averageTime={task.average_time}
                lastTime={task.last_time}
                lastDate={task.last_date}
                lastCompletion={task.last_completion}
                onPress={() => console.log(task.task_id)}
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