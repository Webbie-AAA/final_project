import { StyleSheet, Text, View } from 'react-native'
import moment from 'moment'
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
    <View>
      <Text style={styles.timer}>
        {moment.utc(elapsed).format("HH:mm:ss")}
      </Text>
    </View>
  )
})

export default Timer

const styles = StyleSheet.create({
  timer: {
    color: 'white',
    fontSize: 62,
    fontWeight: 800,
    textShadowColor: 'black',
  }
})