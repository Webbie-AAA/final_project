import { useState, useEffect } from "react"
import { Picker } from "@react-native-picker/picker"
import { Text, TextInput, Alert,KeyboardAvoidingView,ScrollView,Platform } from "react-native"
import { router } from "expo-router"
import { ThemedView } from "../components/themed-view"
import CustomButton from "../components/CustomButton"
import { globalStyles } from "../styles/globalStyles"
import { getCategories } from "../services/categoryService"
import { addSubcategory } from "../services/subcategoryService"

type Category = {
    category_id: number
    name: string
}

export default function AddSubcategory() {
    const [subcategoryName, setSubcategoryName] = useState("")
    const [loading, setLoading] = useState(false)
    const [categories, setCategories] = useState<Category[]>([])
    const [categoryId, setCategoryId] = useState("")

    useEffect(() => {
        async function fetchCategories() {
            try {
                const data = await getCategories()
                setCategories(data)
            } catch (error) {
                Alert.alert("Error", "Failed to fetch categories. Please try again.")
            }
        }

        fetchCategories()
    }, [])

    async function handleAddSubcategory() {
        if (!subcategoryName) {
            Alert.alert("Error", "Subcategory name cannot be empty.")
            return
        }

        if (!categoryId) {
            Alert.alert("Error", "Please select a category.")
            return
        }

        setLoading(true)

        try {
            await addSubcategory(subcategoryName, categoryId)
            Alert.alert("Success", `Subcategory "${subcategoryName}" added successfully!`)
            router.back()
        }  catch (error) {
            console.error("Failed to add subcategory:", error)

            Alert.alert(
                "Error", error instanceof Error ? error.message : "Failed to add subcategory."
            )
        } finally {
            setLoading(false)
        }
    }

    return (
    <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
        <ScrollView
            contentContainerStyle={{ flexGrow: 1 }}
            keyboardShouldPersistTaps="handled"
            keyboardDismissMode="on-drag"
        >
            <ThemedView style={globalStyles.container}>
                <Text style={globalStyles.subtitle}>Select Category</Text>

                <Picker
                    selectedValue={categoryId}
                    onValueChange={(itemValue) => setCategoryId(itemValue)}
                    style={globalStyles.picker}
                >
                    <Picker.Item label="Select a category" value="" />
                    {categories.map((category) => (
                        <Picker.Item
                            key={category.category_id}
                            label={category.name}
                            value={String(category.category_id)}
                        />
                    ))}
                </Picker>

                <Text style={globalStyles.title}>Add Subcategory</Text>

                <TextInput
                    style={globalStyles.input}
                    placeholder="Enter subcategory name"
                    value={subcategoryName}
                    onChangeText={setSubcategoryName}
                />

                <Text style={globalStyles.subtitle}>add a picture</Text>

                <CustomButton
                    title="Add Subcategory"
                    onPress={handleAddSubcategory}
                    loading={loading}
                />
            </ThemedView>
        </ScrollView>
    </KeyboardAvoidingView>
)
}