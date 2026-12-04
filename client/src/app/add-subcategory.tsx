import { useState, useEffect } from "react"
import { Picker } from "@react-native-picker/picker"
import { Text, TextInput, Alert, } from "react-native"
import { router } from "expo-router"
import { ThemedView } from "../components/themed-view"
import CustomButton from "../components/CustomButton"
import { globalStyles } from "../styles/globalStyles"
import { getCategories } from "../services/categoryService"
import { addSubcategory } from "../services/subcategoryService"

type Category = {
    categoryId: number
    categoryName: string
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
        } catch (error) {
            Alert.alert("Error", "Failed to add subcategory. Please try again.")
        } finally {
            setLoading(false)
        }
    }

    return (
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
                        key={category.categoryId}
                        label={category.categoryName}
                        value={category.categoryId}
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
    )
}