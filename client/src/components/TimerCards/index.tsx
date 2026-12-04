import { StyleSheet, Text, View } from 'react-native'
import React from 'react'


const TimerCard = () => {
  return (
    <View style={styles.container}>
      <Text>TimerRefsCards</Text>
    </View>
  )
}

export default TimerCard

const styles = StyleSheet.create({
    container: {
    marginBlock: 50,
    backgroundColor: 'white',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#D0D0D0',
    padding: 12,
    marginBottom: 16,
    alignItems: 'center',
    alignContent: 'center',
  }
})