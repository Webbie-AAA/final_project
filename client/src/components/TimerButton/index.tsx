import { Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'

type TimerButtonProp = {
    title: string;
    color: string;
    background: string;
}
const TimerButton = (props: TimerButtonProp) => {
  return (
    <Pressable style={[styles.button, {backgroundColor: props.background}]}>
    <View >
      <Text style={{color:props.color}}>{props.title}</Text>
    </View>
    </Pressable>
  )
}

export default TimerButton

const styles = StyleSheet.create({
  button: {
    width: 110,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 12,
    justifyContent: 'center',
    alignContent: 'center',
    boxShadow: '3px 3px 3px  black',

   
  }
})