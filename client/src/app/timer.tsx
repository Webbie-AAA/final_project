import { StyleSheet, Text, View, Pressable } from 'react-native'
import React from 'react'
import Timer from '@/components/Timer'
import { globalStyles } from '@/styles/globalStyles'

const DATA = {
  timer: 1234567, //ms between starting time nad current time
  laps: [12345, 23456, 34567, 45678], //ms representing time intervals
}


const timer = () => {
  return (
    <View style={styles.container}>
      <Timer 
     
      interval={DATA.timer}/> 
      <Text >Timer</Text>
      
    </View>
  )
}

export default timer

const styles = StyleSheet.create({
     
    container : {
        flex: 1,
        backgroundColor: '#89CFF0',
        alignItems: 'center'


    },
    timer: {
        color: 'white',
        fontSize: 108,

        

    }
})

//rnfes to make React Native boiler template