import { useState } from 'react'
import {View, Text, TextInput, Pressable, ScrollView, Button, FlatList, KeyboardAvoidingView, Platform, TouchableOpacity} from "react-native"

export default function App(){
    const [question, setQuestion] = useState("")
    const [answer, setAnswer] = useState("")
    const sendMessage = async () => {
        const response = await fetch(`http://127.0.0.1:3005/chat/question`, {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({question: question}, {answer: answer})})
        const data = await response.json()
        console.log(data);
        console.log(data.answer);
        console.log(answer);
        setAnswer(data.answer)
    }

    return (
        <View>
            <Text style = {{ fontSize: 25, fontWeight: "bold"}}>
                Household Assistant
            </Text>
            <Text style = {{ marginTop: 20 }}>
                Hello! How can I help you today?
            </Text>
            <TextInput placeholder='Ask a question...' value={question} onChangeText={setQuestion}></TextInput>
            <TouchableOpacity onPress={sendMessage}>
                <Text>
                    Send
                </Text>
            </TouchableOpacity>
            <Text>
                {answer}
            </Text>
        </View>
    )
}
