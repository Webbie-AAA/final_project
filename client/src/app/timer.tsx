import { StyleSheet, Text, View, Pressable } from 'react-native'
import React from 'react'
import Timer from '@/components/Timer'
import TimerButton from '@/components/TimerButton'
import { globalStyles } from '@/styles/globalStyles'

const DATA = {
  timer: 1234567, //ms between starting time nad current time
  laps: [12345, 23456, 34567, 45678], //ms representing time intervals
}


const timer = () => {
  return (
    <View style={styles.container}>
      <Timer 
      interval={DATA.timer}
      /> 
      <TimerButton
      title='start'
      color='#50D167'
      background='#1B361F'
      />
    </View>
  )
}

export default timer

const styles = StyleSheet.create({
     
    container : {
        flex: 1,
        backgroundColor: '#2A6FB0',
        alignItems: 'center',
        paddingTop: 140,

    },
    
})

//rnfes to make React Native boiler template