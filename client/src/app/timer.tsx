import { StyleSheet, View } from 'react-native'
import Timer, { TimerRef } from '@/components/Timer'
import TimerButton from '@/components/TimerButton'
import { router, useLocalSearchParams } from 'expo-router'
import ButtonsRow from '@/components/ButtonsRow'
import TimeReferences from '@/components/TimerReferences'
import { useRef } from 'react'

export default function TimerScreen() {
  const params = useLocalSearchParams<{
    category_name: string;
    subcategory_id?: string;
    subcategory_name: string;
    task_id: string;
    task_title: string;
    lastDuration?: string;
  }>()

  const timerRef = useRef<TimerRef>(null)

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
        <Timer ref={timerRef} />
      </View>

      <ButtonsRow>

        <TimerButton
          title='Start'
          color='#004D61'
          background='#F0F0F0'
          onPress={() => timerRef.current?.startTimer()}
        />

        <TimerButton
          title='Send'
          color='#F0F0F0'
          background='#004D61'
          onPress={() => {
            const finalTime = timerRef.current?.stopTimer() ?? 0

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
    paddingTop: 70,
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