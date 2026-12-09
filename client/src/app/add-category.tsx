import { useState } from "react"
import { Text, TextInput, Alert, } from "react-native"
import { router } from "expo-router"
import { ThemedView } from "../components/themed-view"
import CustomButton from "../components/CustomButton"
import { globalStyles } from "../styles/globalStyles"
import { addCategory } from "../services/categoryService"
import { useGlobalStyles } from "../styles/globalStyles"
import { useTheme } from "react-native-paper"

export default function AddCategory() {
    const globalStyles = useGlobalStyles();
    const theme = useTheme().colors;
    const [categoryName, setCategoryName] = useState("")
    const [loading, setLoading] = useState(false)

    async function handleAddCategory() {
        if (!categoryName) {
            Alert.alert("Error", "Category name cannot be empty.")
            return
        }

        setLoading(true)

        try {
            await addCategory(categoryName)
            Alert.alert("Success", `Category "${categoryName}" added successfully!`)
            router.back()
        } catch (error) {
            Alert.alert("Error", "Failed to add category. Please try again.")
        } finally {
            setLoading(false)
        }
    }

    return (
        <ThemedView style={globalStyles.container}>
            <Text style={globalStyles.title}>Add Category</Text>
            <TextInput
                style={globalStyles.input}
                placeholder="Enter category name"
                placeholderTextColor={theme.onSurfaceVariant}
                selectionColor={theme.primary}
                value={categoryName}
                onChangeText={setCategoryName}
            />
            <Text style={globalStyles.subtitle}>add a picture</Text>
            <CustomButton
                title="Add Category"
                onPress={handleAddCategory}
                loading={loading}
            />
        </ThemedView>
    )
}