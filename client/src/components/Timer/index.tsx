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
  stopTimer: () => void;
}

const Timer = forwardRef<TimerRef>((props, ref) => {
  const [elapsed, setTimeElapsed] = useState<number | null>(null)
  const startTime = useRef(0)
  const intervalRef = useRef<number | null>(null)


  

  const startTimer = () => {
    startTime.current = Date.now()
    intervalRef.current = setInterval(()=> {
      setTimeElapsed(Date.now() - startTime.current)
     
      
    }, 1000)
  }
   console.log(elapsed)

  const stopTimer = () => {
    if (intervalRef.current === null) return;

    clearInterval(intervalRef.current)
    intervalRef.current = null

    
    
  }



  useImperativeHandle(
    ref, ()=> ({
        startTimer,
        stopTimer
    })
  )

  
  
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