import { Pressable, StyleSheet, Text, View } from 'react-native'
import React, {useState, useRef, Component}from 'react'
import moment from 'moment'

interface TimerState {
  isStarted: boolean;
  time: number;
}

interface TimerProps {
  interval: number;
}



export default class Timer extends Component<TimerProps, TimerState> {

  timer: ReturnType<typeof setInterval> | undefined;

  state: TimerState = {
    time: 0,
    isStarted: false,
  };

  startTimer = (): void => {
    this.setState({
      isStarted: true,
      time: this.state.time,
    });
  

  this.timer = setInterval(
    () => this.setState({
      time: this.state.time + 1
    }),
    1000
  )};

  stopTimer = (): void => {
    this.setState({
      isStarted: false,
    })
    clearInterval(this.timer)
  }

  render() {
    return (
      <View>
        <Text style={styles.timer}>
          {moment().hour(0).minute(0).second(this.state.time).format("HH:mm:ss")}
        </Text>
      </View>
    );
  }
}



const styles = StyleSheet.create({
  
  timer: {
    color: 'white',
    fontSize: 62,
    fontWeight: 800,
    textShadowColor: 'black',
  }
})