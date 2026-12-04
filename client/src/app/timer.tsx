import { StyleSheet, Text, View, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import Timer from '@/components/Timer';
import { ThemedText } from '@/components/themed-text';

const DATA = {
  timer: 450000,
};

export default function TimerScreen() {
  const router = useRouter();

  const {
    task_id,
    task_title,
    category_name
  } = useLocalSearchParams<{
    task_id: string;
    task_title: string;
    category_name: string;
  }>();

  function handleFinish() {
    router.replace({
      pathname: '/timeSubmission/[id]',
      params: {
        id: task_id,
        taskName: task_title,
        categoryName: category_name,
        lastDuration: '600',
        actualDuration: '450'
      }
    });
  }

  return (
    <SafeAreaView style={styles.container}>

      <View style={styles.taskInfo}>
        <ThemedText style={styles.categoryName}>
          {category_name}
        </ThemedText>

        <ThemedText style={styles.taskName}>
          {task_title}
        </ThemedText>
      </View>

      <View style={styles.timerCard}>
        <Text style={styles.timerLabel}>Time remaining</Text>

        <Timer interval={DATA.timer} />
      </View>

      <View style={styles.buttonsRow}>

        <Pressable
          style={[styles.button, styles.startButton]}
          onPress={() => console.log('Start timer')}
        >
          <Text style={styles.buttonText}>Start</Text>
        </Pressable>

        <Pressable
          style={[styles.button, styles.finishButton]}
          onPress={handleFinish}
        >
          <Text style={styles.buttonText}>Finish</Text>
        </Pressable>

      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    padding: 24,
    paddingTop: 80,
  },

  taskInfo: {
    alignItems: 'center',
    marginBottom: 32,
  },

  categoryName: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 8,
  },

  taskName: {
    fontSize: 26,
    fontWeight: '600',
    lineHeight: 34,
    color: '#111827',
    textAlign: 'center',
  },

  timerCard: {
    height: '50%',
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D0D0D0',
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 32,
  },
  timerLabel: {
    fontSize: 16,
    color: '#6B7280',
    marginBottom: 16,
  },

  buttonsRow: {
    flexDirection: 'row',
    gap: 12,
  },

  button: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },

  startButton: {
    backgroundColor: '#4c71c0',
  },

  finishButton: {
    backgroundColor: '#9b2727',
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },

  finishText: {
    color: '#B91C1C',
    fontSize: 16,
    fontWeight: '600',
  },
});