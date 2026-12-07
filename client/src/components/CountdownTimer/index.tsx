import { StyleSheet, Text, View } from 'react-native'
import { useState, useRef, forwardRef, useImperativeHandle, useEffect } from 'react'
import moment from 'moment'

interface CountdownProps {
  averageTime: number;
}

export interface CountdownRef {
  startCountdown: () => void;
  stopCountdown: () => void;
}

const Countdown = forwardRef<CountdownRef, CountdownProps>(({ averageTime }, ref) => {

  const startTime = useRef(0)
  const intervalRef = useRef<number | null>(null)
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

    const finalTime = Math.max(0, averageTime - (Date.now() - startTime.current))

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
      }
    }
  }, [])

  return (
    <View>
      <Text style={{color: 'white'}}>
        {moment.utc(Math.ceil(remainingTime / 1000) * 1000).format('HH:mm:ss')}
      </Text>
    </View>
  )
})

export default Countdown

const styles = StyleSheet.create({})