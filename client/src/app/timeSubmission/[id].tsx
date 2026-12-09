import { View, Text, StyleSheet, Pressable, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter,Stack } from 'expo-router';
import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { createTaskLog } from '@/services/taskLogService';
import { Image } from "react-native";

export default function TimeSubmissionScreen() {
  const router = useRouter();

  const {
    id,
    taskName,
    lastDuration,
    actualDuration
  } = useLocalSearchParams<{
    id: string;
    taskName: string;
    lastDuration: string;
    actualDuration: string;
  }>();

  const [completion, setCompletion] = useState(100);
  const [submitting, setSubmitting] = useState(false);

  function formatDuration(duration: number) {
    const minutes = Math.floor(duration / 60);
    const seconds = duration % 60;

    return `${minutes}:${String(seconds).padStart(2, '0')}`;
  }

  function increaseCompletion() {
    if (completion < 100) {
      setCompletion(completion + 25);
    }
  }

  function decreaseCompletion() {
    if (completion > 0) {
      setCompletion(completion - 25);
    }
  }

  async function handleSubmit() {
    if (submitting) 
  
    return;

    try {
      setSubmitting(true);

      await createTaskLog(
        Number(id),
        Number(actualDuration),
        completion
      );

      router.dismissTo('/Tabs/Home');

    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Failed to save task log');
    } finally {
      setSubmitting(false);
    }
  }

  function handleDiscard() {
    Alert.alert(
      'Discard session',
      'Are you sure you want to discard this session?',
      [
        {
          text: 'Cancel',
          style: 'cancel'
        },
        {
          text: 'Discard',
          style: 'destructive',
          onPress: () => router.dismissTo('/Tabs/Home')
        }
      ]
    );
  }

  return (
    
    

    <SafeAreaView style={styles.container} edges={['bottom']}>
      <Stack.Screen
        options={{
          title: "Session Summary",
          headerShown: true,
          headerTransparent: false,
          headerBackVisible: false,
          gestureEnabled: false
        }}
      />

      <Text style={styles.label}>Recent log</Text>

      <View style={styles.recentLog}>
        <Text style={styles.taskName}>{taskName}</Text>

        <Text style={styles.previousTime}>
          {lastDuration
            ? formatDuration(Number(lastDuration))
            : 'No data'}
        </Text>
      </View>

      <View style={styles.durationCard}>
        <Text style={styles.label}>You took</Text>

        <Text style={styles.duration}>
          {formatDuration(Number(actualDuration))}
        </Text>
      </View>

      <View style={styles.hintCard}>
        <View style={styles.cardHeader}>
          <Image source = {require("@/assets/images/tabIcons/bot.png")} style={styles.icon}/>
          <Text style={styles.label}>Chatbot hints and tips:</Text>
        </View>
            <Text>Smashed it on that task. Have you tried tackling the smaller messes first</Text>
      </View>

  

      <View style={styles.completionSection}>

        <Text style={styles.question}>
          How much of this task did you complete?
        </Text>

        <View style={styles.completionControl}>

          <Pressable
            style={styles.adjustButton}
            onPress={decreaseCompletion}
          >
            <Text style={styles.adjustText}>−</Text>
          </Pressable>

          <View style={styles.percentageBox}>
            <Text style={styles.percentage}>
              {completion}%
            </Text>
          </View>

          <Pressable
            style={styles.adjustButton}
            onPress={increaseCompletion}
          >
            <Text style={styles.adjustText}>+</Text>
          </Pressable>

        </View>
      </View>

      <View style={styles.actions}>

        <Pressable
          style={styles.discardButton}
          onPress={handleDiscard}
          disabled={submitting}
        >
          <Ionicons
            name="trash-outline"
            size={26}
            color="#DC2626"
          />
        </Pressable>

        <Pressable
          style={styles.submitButton}
          onPress={handleSubmit}
          disabled={submitting}
        >
          <Text style={styles.submitText}>
            {submitting ? 'Saving...' : 'Submit'}
          </Text>
        </Pressable>

      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 16,
  },

  heading: {
    fontSize: 26,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 32,
  },

  label: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 8,
  },

  recentLog: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D0D0D0',
    borderRadius: 12,
    padding: 16,
    gap: 12,
    marginBottom: 20,
  },

  taskName: {
    flex: 1,
    fontSize: 16,
    fontWeight: '500',
    color: '#111827',
  },

  previousTime: {
    fontSize: 16,
    color: '#6B7280',
  },

  durationCard: {
    height: '30%',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D0D0D0',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 32,
  },

  duration: {
    fontSize: 80,
    fontWeight: '700',
    color: '#111827',
    fontVariant: ['tabular-nums'],
  },

  completionSection: {
    alignItems: 'center',
    marginBottom: 32,
  },

  question: {
    fontSize: 16,
    color: '#374151',
    textAlign: 'center',
    marginBottom: 20,
  },

  completionControl: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D0D0D0',
    borderRadius: 12,
  },

  adjustButton: {
    paddingVertical: 12,
    paddingHorizontal: 24,
  },

  adjustText: {
    fontSize: 26,
    color: '#374151',
  },

  percentageBox: {
    minWidth: 100,
    alignItems: 'center',
    padding: 14,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: '#D0D0D0',
  },

  percentage: {
    fontSize: 22,
    fontWeight: '600',
    color: '#111827',
  },

  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  discardButton: {
    backgroundColor: '#FEE2E2',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },

  submitButton: {
    flex: 1,
    backgroundColor: '#2563EB',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
  },

  submitText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  hintCard: {
  backgroundColor: '#FFFFFF',
  borderWidth: 1,
  borderColor: '#D0D0D0',
  borderRadius: 12,
  padding: 16,
  gap: 12,
  marginBottom: 24,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  icon: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
});