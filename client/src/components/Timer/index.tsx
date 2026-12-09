import { StyleSheet, Text, View } from 'react-native'
import moment from 'moment'
import { useTheme } from 'react-native-paper'
import {
  useState,
  useRef,
  useEffect,
  useImperativeHandle,
  forwardRef
} from 'react'

export interface TimerRef {
  startTimer: () => void;
  stopTimer: () => number;
}

const Timer = forwardRef<TimerRef>((props, ref) => {
  const theme = useTheme()
  const [elapsed, setTimeElapsed] = useState(0)
  const startTime = useRef(0)
  const intervalRef = useRef<number | null>(null)

  const startTimer = () => {
    if (intervalRef.current !== null) return

    startTime.current = Date.now()

    intervalRef.current = setInterval(() => {
      setTimeElapsed(Date.now() - startTime.current)
    }, 1000)
  }

  const stopTimer = () => {
    if (intervalRef.current === null) return elapsed

    const finalTime = Date.now() - startTime.current

    clearInterval(intervalRef.current)
    intervalRef.current = null

    setTimeElapsed(finalTime)

    return finalTime
  }

  useImperativeHandle(ref, () => ({
    startTimer,
    stopTimer
  }))

  useEffect(() => {
    return () => {
      if (intervalRef.current !== null) {
        clearInterval(intervalRef.current)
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
      Elapsed time
    </Text>

    <Text
      adjustsFontSizeToFit
      numberOfLines={1}
      style={[
        styles.timer,
        { color: theme.colors.onSurface }
      ]}
    >
      {moment.utc(elapsed).format('HH:mm:ss')}
    </Text>
  </View>
)

})

export default Timer


const styles = StyleSheet.create({
  container: {
    width: '100%',
    alignItems: 'center',
    gap: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
  },
  timer: {
    width: '100%',
    fontSize: 56,
    fontWeight: '600',
    fontVariant: ['tabular-nums'],
    letterSpacing: -2,
    textAlign: 'center',
  },
})
