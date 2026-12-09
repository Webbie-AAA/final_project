import { View, Text, StyleSheet, Pressable, Alert, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
<<<<<<< HEAD
import { Icon, useLocalSearchParams, useRouter } from 'expo-router';
=======
import { useLocalSearchParams, useRouter,Stack } from 'expo-router';
>>>>>>> origin/nathan_session_style
import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { createTaskLog } from '@/services/taskLogService';
import { Image } from "react-native";
import { useTheme } from 'react-native-paper';

export default function TimeSubmissionScreen() {
  const router = useRouter();
  const theme = useTheme();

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
    <SafeAreaView
      style={[
        styles.container,
        { backgroundColor: theme.colors.background }
      ]}
      edges={['bottom']}
    >
      <Stack.Screen
        options={{
          title: "Session Summary",
          headerShown: true,
          headerTransparent: false,
          headerBackVisible: false,
          gestureEnabled: false,
          headerStyle: {
            backgroundColor: theme.colors.background
          },
          headerTintColor: theme.colors.onBackground,
          headerShadowVisible: false
        }}
      />

      <Text style={[
        styles.label,
        { color: theme.colors.onSurfaceVariant }
      ]}>
        Recent log
      </Text>

      <View style={[
        styles.recentLog,
        {
          backgroundColor: theme.colors.surface,
          borderColor: theme.colors.outlineVariant
        }
      ]}>
        <Text style={[
          styles.taskName,
          { color: theme.colors.onSurface }
        ]}>
          {taskName}
        </Text>

        <Text style={[
          styles.previousTime,
          { color: theme.colors.onSurfaceVariant }
        ]}>
          {lastDuration
            ? formatDuration(Number(lastDuration))
            : 'No data'}
        </Text>
      </View>

      <View style={[
        styles.durationCard,
        {
          backgroundColor: theme.colors.surface,
          borderColor: theme.colors.outlineVariant
        }
      ]}>
        <Text style={[
          styles.label,
          { color: theme.colors.onSurfaceVariant }
        ]}>
          You took
        </Text>

        <Text style={[
          styles.duration,
          { color: theme.colors.onSurface }
        ]}>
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

      <View style={[
        styles.hintCard,
        {
          backgroundColor: theme.colors.surface,
          borderColor: theme.colors.outlineVariant
        }
      ]}>
        <View style={styles.cardHeader}>
          <Image
            source={require("@/assets/images/tabIcons/bot.png")}
            style={[
              styles.icon,
              { tintColor: theme.colors.onSurface }
            ]}
          />

          <Text style={[
            styles.label,
            { color: theme.colors.onSurfaceVariant }
          ]}>
            Chatbot hints and tips:
          </Text>
        </View>

        <Text style={{ color: theme.colors.onSurface }}>
          Smashed it on that task. Have you tried tackling the smaller messes first
        </Text>
      </View>

      <View style={styles.completionSection}>

        <Text style={[
          styles.question,
          { color: theme.colors.onBackground }
        ]}>
          How much of this task did you complete?
        </Text>

        <View style={[
          styles.completionControl,
          {
            backgroundColor: theme.colors.surface,
            borderColor: theme.colors.outlineVariant
          }
        ]}>

          <Pressable
            style={styles.adjustButton}
            onPress={decreaseCompletion}
          >
            <Text style={[
              styles.adjustText,
              { color: theme.colors.onSurface }
            ]}>
              −
            </Text>
          </Pressable>

          <View style={[
            styles.percentageBox,
            { borderColor: theme.colors.outlineVariant }
          ]}>
            <Text style={[
              styles.percentage,
              { color: theme.colors.onSurface }
            ]}>
              {completion}%
            </Text>
          </View>

          <Pressable
            style={styles.adjustButton}
            onPress={increaseCompletion}
          >
            <Text style={[
              styles.adjustText,
              { color: theme.colors.onSurface }
            ]}>
              +
            </Text>
          </Pressable>

        </View>
      </View>

      <View style={styles.actions}>

        <Pressable
          style={[
            styles.discardButton,
            { backgroundColor: theme.colors.errorContainer }
          ]}
          onPress={handleDiscard}
          disabled={submitting}
        >
          <Ionicons
            name="trash-outline"
            size={26}
            color={theme.colors.onErrorContainer}
          />
        </Pressable>

        <Pressable
          style={[
            styles.submitButton,
            { backgroundColor: theme.colors.primary }
          ]}
          onPress={handleSubmit}
          disabled={submitting}
        >
          <Text style={[
            styles.submitText,
            { color: theme.colors.onPrimary }
          ]}>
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
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 16,
  },

  heading: {
    fontSize: 26,
    fontWeight: '600',
    marginBottom: 32,
  },

  label: {
    fontSize: 14,
    marginBottom: 8,
  },

  recentLog: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
    gap: 12,
    marginBottom: 20,
  },

  taskName: {
    flex: 1,
    fontSize: 16,
    fontWeight: '500',
  },

  previousTime: {
    fontSize: 16,
  },

  durationCard: {
    height: '30%',
    borderWidth: 1,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 32,
  },

  duration: {
    fontSize: 80,
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
  },

  completionSection: {
    alignItems: 'center',
    marginBottom: 32,
  },

  question: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 20,
  },

  completionControl: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 12,
  },

  adjustButton: {
    paddingVertical: 12,
    paddingHorizontal: 24,
  },

  adjustText: {
    fontSize: 26,
  },

  percentageBox: {
    minWidth: 100,
    alignItems: 'center',
    padding: 14,
    borderLeftWidth: 1,
    borderRightWidth: 1,
  },

  percentage: {
    fontSize: 22,
    fontWeight: '600',
  },

  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  discardButton: {
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },

  submitButton: {
    flex: 1,
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
  },

  submitText: {
    fontSize: 18,
    fontWeight: '600',
  },

  hintCard: {
    borderWidth: 1,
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