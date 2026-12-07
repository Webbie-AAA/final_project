import { StyleSheet, Text, TextInput, View } from 'react-native'
import { useLocalSearchParams } from 'expo-router';
import { useEffect, useRef, useState } from 'react'

const timeSubmission = () => {
  const params = useLocalSearchParams();
  const [inputValue, setInputValue] = useState("");
  const count = useRef(0)

  count.current += 1
  
  return (
    <View>
      <TextInput value={inputValue} onChangeText={setInputValue}></TextInput>
      <Text>Render Count: {count.current}</Text>
    </View>
  )
}

export default timeSubmission

const styles = StyleSheet.create({})