import { StyleSheet, Text, View } from 'react-native'
import { useLocalSearchParams } from 'expo-router';
import React from 'react'

const timeSubmission = () => {
  const params = useLocalSearchParams();
  console.log(params.task_id)
  
  return (
    <View>
      <Text>TimeSubmission</Text>
    </View>
  )
}

export default timeSubmission

const styles = StyleSheet.create({})