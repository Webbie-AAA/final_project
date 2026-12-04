import { Pressable, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import {router} from 'expo-router'

type TimerButtonProp = {
    title: string;
    color: string;
    background: string;
    onPress?: () => void;
}
const TimerButton = (props: TimerButtonProp) => {
  return (

    <TouchableOpacity 
    onPress={props.onPress}
    activeOpacity={0.7}
    style={[styles.button, {backgroundColor: props.background}]}>
      <Text style={[styles.buttonTitle, {color:props.color}]}>{props.title}</Text>
    </TouchableOpacity>

  )
}

export default TimerButton

const styles = StyleSheet.create({
  button: {
    marginTop: 30,
    width: 118,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 14,
    justifyContent: 'center',
    alignContent: 'center',
    boxShadow: '3px 5px 5px 5px #28283d',
    backgroundImage: 'radial-gradient(93% 87% at 87% 89%, rgba(224, 211, 211, 0.2) 0%, transparent 86.18%), radial-gradient(66% 66% at 26% 20%, rgba(255, 255, 255, 0.55) 0%, rgba(255, 255, 255, 0) 69.79%, rgba(255, 255, 255, 0) 100%)',
    padding: '15px 25px',
    paddingBlockEnd: 15,
    marginInlineEnd: 15,
    marginInlineStart: 15
    
  },
  buttonTitle:{
    fontSize: 23,
    fontFamily: 'CerebriSans-Regular,-apple-system,system-ui,Roboto,sans-serif',
    fontWeight: 'bold',
    cursor: 'pointer',

  },
  


})


