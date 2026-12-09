
import { useState, useEffect } from "react"
import { Picker } from "@react-native-picker/picker"
import {
    Text,
    TextInput,
    Alert,
    KeyboardAvoidingView,
    ScrollView,
    Platform
} from "react-native"
import { router } from "expo-router"
import { useTheme } from "react-native-paper"
import { ThemedView } from "../components/themed-view"
import CustomButton from "../components/CustomButton"
import { useGlobalStyles } from "../styles/globalStyles"
import { getCategories } from "../services/categoryService"
import { getSubcategories } from "../services/subcategoryService"
import { addTask } from "../services/taskService"

type Category = {
    category_id: number
    name: string
}

type Subcategory = {
    subcategory_id: number
    name: string
}

export default function AddTask() {

    const theme = useTheme().colors
    const globalStyles = useGlobalStyles()

    const [taskName, setTaskName] = useState("")
    const [loading, setLoading] = useState(false)
    const [categories, setCategories] = useState<Category[]>([])
    const [subcategories, setSubcategories] = useState<Subcategory[]>([])
    const [categoryId, setCategoryId] = useState("")
    const [subcategoryId, setSubcategoryId] = useState("")

    useEffect(() => {
        async function fetchCategories() {
            try {
                const data = await getCategories()
                setCategories(data)
            } catch (error) {
                Alert.alert(
                    "Error",
                    "Failed to fetch categories. Please try again."
                )
            }
        }

        fetchCategories()
    }, [])

    useEffect(() => {
        let active = true

        async function fetchSubcategories() {
            try {
                const data = await getSubcategories(categoryId)

                if (active) {
                    setSubcategories(data)
                }
            } catch (error) {
                if (active) {
                    Alert.alert(
                        "Error",
                        "Failed to fetch subcategories. Please try again."
                    )
                }
            }
        }

        if (categoryId) {
            fetchSubcategories()
        }

        return () => {
            active = false
        }
    }, [categoryId])

    async function handleAddTask() {
        if (!categoryId) {
            Alert.alert("Error", "Please select a category.")
            return
        }

        if (!subcategoryId) {
            Alert.alert("Error", "Please select a subcategory.")
            return
        }

        if (!taskName.trim()) {
            Alert.alert("Error", "Task name cannot be empty.")
            return
        }

        setLoading(true)

        try {
            await addTask(taskName.trim(), subcategoryId)

            Alert.alert(
                "Success",
                `Task "${taskName}" added successfully!`
            )

            router.back()

        } catch (error) {
            console.error("Failed to add task:", error)

            Alert.alert(
                "Error",
                "Failed to add task. Please try again."
            )
        } finally {
            setLoading(false)
        }
    }

    return (
        <KeyboardAvoidingView
            style={{
                flex: 1,
                backgroundColor: theme.background
            }}
            behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
            <ScrollView
                contentContainerStyle={{ flexGrow: 1 }}
                keyboardShouldPersistTaps="handled"
                keyboardDismissMode="on-drag"
            >
                <ThemedView style={globalStyles.container}>

                    <Text style={globalStyles.subtitle}>
                        Select Category
                    </Text>

                    <Picker
                        selectedValue={categoryId}
                        onValueChange={(itemValue) => {
                            if (itemValue !== categoryId) {
                                setCategoryId(itemValue)
                                setSubcategoryId("")
                                setSubcategories([])
                            }
                        }}
                        style={globalStyles.picker}
                        itemStyle={globalStyles.pickerItem}
                    >
                        <Picker.Item
                            label="Select a category"
                            value=""
                            color={theme.onSurfaceVariant}
                        />

                        {categories.map((category) => (
                            <Picker.Item
                                key={category.category_id}
                                label={category.name}
                                value={String(category.category_id)}
                                color={theme.onSurface}
                            />
                        ))}
                    </Picker>

                    <Text style={globalStyles.subtitle}>
                        Select Subcategory
                    </Text>

                    <Picker
                        selectedValue={subcategoryId}
                        onValueChange={(itemValue) =>
                            setSubcategoryId(itemValue)
                        }
                        style={globalStyles.picker}
                        itemStyle={globalStyles.pickerItem}
                    >
                        <Picker.Item
                            label="Select a subcategory"
                            value=""
                            color={theme.onSurfaceVariant}
                        />

                        {subcategories.map((subcategory) => (
                            <Picker.Item
                                key={subcategory.subcategory_id}
                                label={subcategory.name}
                                value={String(subcategory.subcategory_id)}
                                color={theme.onSurface}
                            />
                        ))}
                    </Picker>

                    <Text style={globalStyles.title}>
                        Add Task
                    </Text>

                    <TextInput
                        style={globalStyles.input}
                        placeholder="Enter task name"
                        placeholderTextColor={theme.onSurfaceVariant}
                        selectionColor={theme.primary}
                        value={taskName}
                        onChangeText={setTaskName}
                    />

                    <Text style={globalStyles.subtitle}>
                        add a picture
                    </Text>

                    <CustomButton
                        title="Add Task"
                        onPress={handleAddTask}
                        loading={loading}
                    />

                </ThemedView>
            </ScrollView>
        </KeyboardAvoidingView>
    )
}
