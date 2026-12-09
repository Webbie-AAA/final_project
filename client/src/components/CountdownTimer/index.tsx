
import { StyleSheet, Text, View } from 'react-native'
import {
  useState,
  useRef,
  forwardRef,
  useImperativeHandle,
  useEffect
} from 'react'
import moment from 'moment'
import { useTheme } from 'react-native-paper'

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

    const startCountdown = () => {
      if (intervalRef.current !== null) return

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

    const averageTimeReached =
      remainingTime === 0 && averageTime > 0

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
            .format('HH:mm:ss')}
        </Text>

        {averageTimeReached && (
          <Text
            style={[
              styles.status,
              { color: theme.colors.error }
            ]}
          >
            Average time reached
          </Text>
        )}
      </View>
    )
  }
)

export default Countdown

const styles = StyleSheet.create({
  container: {
    width: '100%',
    alignItems: 'center',
    gap: 6,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    letterSpacing: 0.5,
  },
  countdown: {
    fontSize: 32,
    fontWeight: '600',
    fontVariant: ['tabular-nums'],
    letterSpacing: -0.5,
  },
  status: {
    fontSize: 12,
    fontWeight: '500',
    marginTop: 4,
  },
})
