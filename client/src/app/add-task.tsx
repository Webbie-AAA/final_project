import { useState, useEffect } from "react"
import { Picker } from "@react-native-picker/picker"
import {
    Text,
    TextInput,
    Alert,
    KeyboardAvoidingView,
    ScrollView,
    Platform,
    StyleSheet,
    View
} from "react-native"
import { router } from "expo-router"
import { useTheme } from "react-native-paper"
import { ThemedView } from "../components/themed-view"
import CustomButton from "../components/CustomButton"
import { useGlobalStyles } from "../styles/globalStyles"
import { getCategories } from "../services/categoryService"
import { getSubcategories } from "../services/subcategoryService"
import { addTask } from "../services/taskService"
import { useHeaderHeight } from "@react-navigation/elements"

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
    const headerHeight = useHeaderHeight()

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
            keyboardVerticalOffset={Platform.OS === "ios" ? headerHeight : 0}
        >
            <ScrollView
                style={{ flex: 1 }}
                contentContainerStyle={styles.scrollContent}
                keyboardShouldPersistTaps="handled"
                keyboardDismissMode="on-drag"
                showsVerticalScrollIndicator={false}
            >
                <ThemedView
                    style={[
                        styles.container,
                        { backgroundColor: theme.background }
                    ]}
                >

                    <Picker
                        selectedValue={categoryId}
                        onValueChange={(itemValue) => {
                            if (itemValue !== categoryId) {
                                setCategoryId(itemValue)
                                setSubcategoryId("")
                                setSubcategories([])
                            }
                        }}
                        style={[
                            globalStyles.picker,
                            styles.picker
                        ]}
                        itemStyle={[
                            globalStyles.pickerItem,
                            styles.pickerItem
                        ]}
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

                    <Picker
                        selectedValue={subcategoryId}
                        onValueChange={(itemValue) =>
                            setSubcategoryId(itemValue)
                        }
                        style={[
                            globalStyles.picker,
                            styles.picker
                        ]}
                        itemStyle={[
                            globalStyles.pickerItem,
                            styles.pickerItem
                        ]}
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

                    

                    <TextInput
                        style={[
                            globalStyles.input,
                            styles.input
                        ]}
                        placeholder="Enter Task name"
                        placeholderTextColor={theme.onSurfaceVariant}
                        selectionColor={theme.primary}
                        value={taskName}
                        onChangeText={setTaskName}
                    />

                    <Text
                        style={[
                            globalStyles.subtitle,
                            styles.subtitle
                        ]}
                    >
                        Attach a picture
                    </Text>

                    <View style={styles.buttonContainer}>
                        <CustomButton
                            title="Add"
                            onPress={handleAddTask}
                            loading={loading}
                        />
                    </View>

                </ThemedView>
            </ScrollView>
        </KeyboardAvoidingView>
    )
}

const styles = StyleSheet.create({
    scrollContent: {
        paddingHorizontal: 20,
        paddingTop: 16,
        paddingBottom: 24,
    },

    container: {
        width: "100%",
        justifyContent: "flex-start",
        gap: 12,
    },

    picker: {
        width: "100%",
        height: Platform.OS === "ios" ? 120 : 50,
        marginVertical: 0,
    },

    pickerItem: {
        height: 120,
        fontSize: 16,
    },

    title: {
        marginTop: 8,
        marginBottom: 0,
    },

    input: {
        width: "100%",
        height: 50,
        marginVertical: 0,
    },

    subtitle: {
        marginVertical: 0,
    },

    buttonContainer: {
        width: "100%",
        alignItems: "center",
        marginTop: 16,
    },
})