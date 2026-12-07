import { StyleSheet, View } from 'react-native'
import Timer, { TimerRef } from '@/components/Timer'
import TimerButton from '@/components/TimerButton'
import { router, useLocalSearchParams } from 'expo-router'
import ButtonsRow from '@/components/ButtonsRow'
import TimeReferences from '@/components/TimerReferences'
import Countdown, { CountdownRef } from '@/components/CountdownTimer'
import { useRef } from 'react'

export default function TimerScreen() {
  const params = useLocalSearchParams<{
    category_name: string;
    subcategory_id?: string;
    subcategory_name: string;
    task_id: string;
    task_title: string;
    lastDuration?: string;
    average_time: string;
  }>()


  const parse_avg_time = JSON.parse(typeof params.average_time === 'string' ? params.average_time : 'null')
  const avg_time = parse_avg_time.minutes + ':' +  parse_avg_time.seconds

  const avg_time_ms =
  (Number(parse_avg_time.minutes) * 60 +
   Number(parse_avg_time.seconds)) * 1000


  const timerRef = useRef<TimerRef>(null)
  const countdownRef = useRef<CountdownRef>(null)

  return (
    <View style={styles.container}>

      <TimeReferences
        type='Subcategory'
        type_name={params.subcategory_name}
      />

      <TimeReferences
        type='Task'
        type_name={params.task_title}
      />


      <View style={styles.watchContainer}>
        <Countdown
    ref={countdownRef}
    averageTime={avg_time_ms}
  />
        <Timer ref={timerRef} />
      </View>

      <ButtonsRow>

        <TimerButton
  title='Start'
  color='#004D61'
  background='#F0F0F0'
  onPress={() => {
    timerRef.current?.startTimer()
    countdownRef.current?.startCountdown()
  }}
/>
        

        <TimerButton
          title='Finish'
          color='#F0F0F0'
          background='#004D61'
          onPress={() => {
            const finalTime = timerRef.current?.stopTimer() ?? 0
            countdownRef.current?.stopCountdown()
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
                actualDuration: String(Math.floor(finalTime / 1000))
              }
            })
          }}
        />

      </ButtonsRow>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#BBDEFB',
    alignItems: 'center',
    paddingTop: 80,
    paddingHorizontal: 24
  },
  watchContainer: {
    backgroundColor: 'black',
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#D0D0D0',
    padding: 30,
    marginBottom: 20,
    boxShadow: '0 0 5px 5px #888',
  },
})