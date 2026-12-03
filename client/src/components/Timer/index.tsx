import { Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import CustomButton from '../CustomButton'
import { globalStyles } from '@/styles/globalStyles'


type TimerProps = {
  interval: number;
}
const Timer = (props: TimerProps) => {
  return (
    <View  >
      <Text>{props.interval}</Text>
       
    </View>
  )
}

export default Timer

const styles = StyleSheet.create({})