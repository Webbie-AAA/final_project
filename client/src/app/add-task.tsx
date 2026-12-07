import { useState } from "react"
import { Text, TextInput, Alert, } from "react-native"
import { router } from "expo-router"
import { ThemedView } from "../components/themed-view"
import CustomButton from "../components/CustomButton"
import { globalStyles } from "../styles/globalStyles"

export default function AddTask() {
    const [taskName, setTaskName] = useState("")
    const [loading, setLoading] = useState(false)

    async function handleAddTask() {
        if (!taskName) {
            Alert.alert("Error", "Task name cannot be empty.")
            return
        }

        setLoading(true)

        try {
            Alert.alert("Success", `Task "${taskName}" added successfully!`)
            router.back()
        } catch (error) {
            Alert.alert("Error", "Failed to add task. Please try again.")
        } finally {
            setLoading(false)
        }
    }

    return (
        <ThemedView style={globalStyles.container}>
            <Text style={globalStyles.title}>Add Task</Text>
            <TextInput
                style={globalStyles.input}
                placeholder="Enter task name"
                value={taskName}
                onChangeText={setTaskName}
            />
            <Text style={globalStyles.subtitle}>add a picture</Text>
            <CustomButton
                title="Add Task"
                onPress={handleAddTask}
                loading={loading}
            />
        </ThemedView>
    )
}