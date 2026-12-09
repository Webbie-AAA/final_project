
import { StyleSheet, Text, View } from "react-native"
import {
  useState,
  useRef,
  forwardRef,
  useImperativeHandle,
  useEffect
} from "react"
import moment from "moment"
import { useTheme } from "react-native-paper"
import { useAudioPlayer } from "expo-audio"

interface CountdownProps {
  averageTime: number;
}

export interface CountdownRef {
  startCountdown: () => void;
  stopCountdown: () => void;
}

const Countdown = forwardRef<CountdownRef, CountdownProps>(
  ({ averageTime }, ref) => {

    const theme = useTheme()

    const startTime = useRef(0)
    const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
    const [remainingTime, setRemainingTime] = useState(averageTime)

    const player = useAudioPlayer(
      require("@/assets/sounds/notification.mp3")
    )

    const soundPlayed = useRef(false)

    const averageTimeReached =
      remainingTime === 0 && averageTime > 0

    useEffect(() => {
      if (averageTimeReached && !soundPlayed.current) {
        soundPlayed.current = true

        async function playNotification() {
          try {
            await player.seekTo(0)
            player.play()
          } catch (error) {
            console.error("Failed to play notification:", error)
          }
        }

        playNotification()
      }
    }, [averageTimeReached, player])

    const startCountdown = () => {
      if (intervalRef.current !== null) return

      soundPlayed.current = false
      setRemainingTime(averageTime)

      startTime.current = Date.now()

      intervalRef.current = setInterval(() => {
        const elapsed = Date.now() - startTime.current

        const remaining = Math.max(0, averageTime - elapsed)

        setRemainingTime(remaining)

        if (remaining === 0) {
          stopCountdown()
        }
      }, 1000)
    }

    const stopCountdown = () => {
      if (intervalRef.current === null) return

      const finalTime = Math.max(
        0,
        averageTime - (Date.now() - startTime.current)
      )

      clearInterval(intervalRef.current)
      intervalRef.current = null

      setRemainingTime(finalTime)
    }

    useImperativeHandle(ref, () => ({
      startCountdown,
      stopCountdown
    }))

    useEffect(() => {
      return () => {
        if (intervalRef.current !== null) {
          clearInterval(intervalRef.current)
          intervalRef.current = null
        }
      }
    }, [])

    return (
      <View style={styles.container}>

        <Text
          style={[
            styles.label,
            { color: theme.colors.onSurfaceVariant }
          ]}
        >
          Time remaining
        </Text>

        <Text
          style={[
            styles.countdown,
            {
              color: averageTimeReached
                ? theme.colors.error
                : theme.colors.primary
            }
          ]}
        >
          {moment
            .utc(Math.ceil(remainingTime / 1000) * 1000)
            .format("HH:mm:ss")}
        </Text>

        {averageTimeReached && (
          <View
            style={[
              styles.notification,
              {
                backgroundColor: theme.dark
                  ? "#4A1935"
                  : "#FCE7F3",

                borderColor: theme.dark
                  ? "#BE185D"
                  : "#F472B6"
              }
            ]}
          >
            <Text
              style={[
                styles.notificationTitle,
                {
                  color: theme.dark
                    ? "#F9A8D4"
                    : "#9D174D"
                }
              ]}
            >
              ⏱ Average time reached
            </Text>

            <Text
              style={[
                styles.notificationText,
                {
                  color: theme.dark
                    ? "#FBCFE8"
                    : "#BE185D"
                }
              ]}
            >
              You have reached your usual time for this task.
            </Text>
          </View>
        )}

      </View>
    )
  }
)

export default Countdown

const styles = StyleSheet.create({
  container: {
    width: "100%",
    alignItems: "center",
    gap: 6,
  },

  label: {
    fontSize: 14,
    fontWeight: "500",
    letterSpacing: 0.5,
  },

  countdown: {
    fontSize: 32,
    fontWeight: "600",
    fontVariant: ["tabular-nums"],
    letterSpacing: -0.5,
  },

  notification: {
    width: "100%",
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
    marginVertical: 12,
  },

  notificationTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 4,
  },

  notificationText: {
    fontSize: 15,
  },
})
