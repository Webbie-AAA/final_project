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
import { ThemedView } from "../components/themed-view"
import CustomButton from "../components/CustomButton"
import { useGlobalStyles } from "../styles/globalStyles"
import { useTheme } from "react-native-paper"
import { getCategories } from "../services/categoryService"
import { addSubcategory } from "../services/subcategoryService"
import { useHeaderHeight } from "@react-navigation/elements"

type Category = {
    category_id: number
    name: string
}

export default function AddSubcategory() {
    const globalStyles = useGlobalStyles()
    const theme = useTheme().colors
    const headerHeight = useHeaderHeight()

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
                        onValueChange={(itemValue) => setCategoryId(itemValue)}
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

                    

                    <TextInput
                        style={[
                            globalStyles.input,
                            styles.input
                        ]}
                        placeholder="Enter subcategory name"
                        placeholderTextColor={theme.onSurfaceVariant}
                        selectionColor={theme.primary}
                        value={subcategoryName}
                        onChangeText={setSubcategoryName}
                    />

                    <Text
                        style={[
                            globalStyles.subtitle,
                            styles.subtitle
                        ]}
                    >
                        Attach picture
                    </Text>

                    <View style={styles.buttonContainer}>
                        <CustomButton
                            title="Add"
                            onPress={handleAddSubcategory}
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