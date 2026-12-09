
import { StyleSheet, View, ScrollView } from 'react-native'
import { useTheme } from 'react-native-paper'
import { useRef, useState } from 'react'
import { Stack, router, useLocalSearchParams } from 'expo-router'
import { MaterialCommunityIcons } from '@expo/vector-icons'

import Timer, { TimerRef } from '@/components/Timer'
import Countdown, { CountdownRef } from '@/components/CountdownTimer'
import TimerButton from '@/components/TimerButton'
import TimeReferences from '@/components/TimerReferences'
import ButtonsRow from '@/components/ButtonsRow'

export default function TimerScreen() {
  const theme = useTheme()

  const params = useLocalSearchParams<{
    category_name: string;
    subcategory_id?: string;
    subcategory_name: string;
    task_id: string;
    task_title: string;
    lastDuration?: string;
    average_time: string;
  }>()

  const parse_avg_time = JSON.parse(
    typeof params.average_time === 'string'
      ? params.average_time
      : 'null'
  )

  const avg_time_ms =
    (Number(parse_avg_time?.hours ?? 0) * 3600 +
      Number(parse_avg_time?.minutes ?? 0) * 60 +
      Number(parse_avg_time?.seconds ?? 0)) * 1000

  const timerRef = useRef<TimerRef>(null)
  const countdownRef = useRef<CountdownRef>(null)

  const [isRunning, setIsRunning] = useState(false)

  const handleStart = () => {
    if (isRunning) return

    timerRef.current?.startTimer()
    countdownRef.current?.startCountdown()

    setIsRunning(true)
  }

  const handleFinish = () => {
    if (!isRunning) return

    const finalTime = timerRef.current?.stopTimer() ?? 0

    countdownRef.current?.stopCountdown()

    setIsRunning(false)

    router.push({
      pathname: '/timeSubmission/[id]',
      params: {
        category_name: params.category_name,
        subcategory_id: params.subcategory_id ?? '',
        subcategory_name: params.subcategory_name,
        subcategory_title: params.subcategory_name,
        task_id: params.task_id,
        task_title: params.task_title,
        id: params.task_id,
        taskName: params.task_title,
        lastDuration: params.lastDuration ?? '',
        actualDuration: String(
          Math.floor(finalTime / 1000)
        )
      }
    })
  }

  return (
    <View
      style={[
        styles.screen,
        { backgroundColor: theme.colors.background }
      ]}
    >
      <Stack.Screen
        options={{
          title: 'Timer',
          headerStyle: {
            backgroundColor: theme.colors.background
          },
          headerTintColor: theme.colors.onBackground,
          headerShadowVisible: false,
        }}
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >


        <View
          style={[
            styles.timerSection,
            {
              backgroundColor:
                theme.colors.primaryContainer
            }
          ]}
        >
          <MaterialCommunityIcons
            name="timer-outline"
            size={36}
            color={theme.colors.onPrimaryContainer}
          />

          <Timer ref={timerRef} />

          <View
            style={[
              styles.timerDivider,
              {
                backgroundColor:
                  theme.colors.onPrimaryContainer
              }
            ]}
          />

          <Countdown
            ref={countdownRef}
            averageTime={avg_time_ms}
          />

          <View style={styles.controls}>
            <ButtonsRow>
              <TimerButton
                title={isRunning ? 'Running' : 'Start'}
                variant="tonal"
                icon={isRunning ? 'timer-outline' : 'play'}
                disabled={isRunning}
                onPress={handleStart}
              />

              <TimerButton
                title="Finish"
                variant="filled"
                icon="stop"
                disabled={!isRunning}
                onPress={handleFinish}
              />
            </ButtonsRow>
          </View>
        </View>

        {/* LOWER SECTION — TASK INFORMATION */}

        <View style={styles.detailsSection}>

          <View
            style={[
              styles.taskIcon,
              {
                backgroundColor:
                  theme.colors.primaryContainer
              }
            ]}
          >
            <MaterialCommunityIcons
              name="clipboard-text-outline"
              size={32}
              color={theme.colors.onPrimaryContainer}
            />
          </View>

          <TimeReferences
            type="Subcategory"
            type_name={params.subcategory_name}
          />

          <View
            style={[
              styles.detailsDivider,
              { backgroundColor: theme.colors.primary }
            ]}
          />

          <TimeReferences
            type="Current task"
            type_name={params.task_title}
          />

        </View>

      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },

  scrollContent: {
    flexGrow: 1,
  },

  timerSection: {
    width: '100%',
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',

    paddingTop: 32,
    paddingBottom: 32,
    paddingHorizontal: 24,

    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,

    gap: 24,
  },

  timerDivider: {
    width: '85%',
    height: 3,
    borderRadius: 2,
    opacity: 0.15,
  },

  controls: {
    width: '100%',
    maxWidth: 480,
    marginTop: 8,
  },

  detailsSection: {
    flexGrow: 1,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',

    paddingHorizontal: 24,
    paddingVertical: 32,

    gap: 24,
  },

  taskIcon: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },

  detailsDivider: {
    width: 40,
    height: 3,
    borderRadius: 2,
  },
})
