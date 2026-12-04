import { Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { globalStyles } from '@/styles/globalStyles'
import moment from 'moment'


type TimerProps = {
  interval: number;
}
const Timer = (props: TimerProps) => {
  const duration = moment.duration(props.interval)
  return (
    <View>
     
        <Text style={styles.timer}>{duration.hours()}:{duration.minutes()}:{duration.seconds()}</Text>

 
    </View>
  )
}

export default Timer

const styles = StyleSheet.create({
  
  timer: {
  fontSize: 80,
  fontWeight: '700',
  color: '#111827',
  lineHeight: 100,
  textAlign: 'center',
  fontVariant: ['tabular-nums'],
}
})