import { Text, Pressable, StyleSheet } from "react-native"
import { MaterialCommunityIcons } from "@expo/vector-icons"
import { ComponentProps } from "react"
import { useTheme } from "react-native-paper";

type IconName = ComponentProps<typeof MaterialCommunityIcons>["name"]

type Props = {
    name: string
    onPress: () => void
}

const subcategoryIcons: Record<string, IconName> = {
    // Health and Wellbeing
    "fitness": "dumbbell",
    "exercise": "run",
    "nutrition": "food-apple",
    "mental wellbeing": "meditation",
    "sleep": "sleep",
    "personal care": "shower",

    // House Cleaning
    "kitchen": "stove",
    "bathroom": "bathtub-outline",
    "laundry": "washing-machine",
    "living room": "sofa-outline",
    "bedroom": "bed-outline",
    "cleaning": "broom",

    // Organising and Productivity
    "planning": "calendar-check",
    "organising": "folder-outline",
    "productivity": "clipboard-check-outline",
    "daily routine": "calendar-clock",
    "organisation": "folder-open-outline",

    // Work and Study
    "studying": "book-open-variant",
    "study": "book-open-variant",
    "work": "briefcase-outline",
    "coding": "code-tags",
    "personal projects": "laptop",
    "reading": "bookshelf",

    // Personal Finances
    "budgeting": "wallet-outline",
    "savings": "piggy-bank-outline",
    "bills": "receipt",
    "expenses": "cash-multiple",
    "investments": "chart-line",

    // Other subcategories
    "cooking": "chef-hat",
    "shopping": "cart-outline",
    "travel": "airplane",
    "gardening": "flower-outline",
    "music": "music",
    "gaming": "gamepad-variant-outline"
}


export default function SubCategoryCard({ name, onPress }: Props) {
    const theme = useTheme().colors;

    const iconName =
        subcategoryIcons[name.trim().toLowerCase()] || "shape-outline";

    return (
        <Pressable
            style={[
                styles.card,
                {
                    backgroundColor: theme.elevation.level2,
                    borderColor: theme.outlineVariant,
                }
            ]}
            onPress={onPress}
        >
            <MaterialCommunityIcons
                name={iconName}
                size={90}
                color={theme.primary}
                style={styles.backgroundIcon}
            />

            <Text style={[
                styles.name,
                { color: theme.onSurface }
            ]}>
                {name}
            </Text>

        </Pressable>
    );
}




const styles = StyleSheet.create({
    card: {
        width: 150,
        height: 120,
        borderRadius: 12,
        borderWidth: 1,
        padding: 12,
        position: "relative",
        overflow: "hidden",
        flexShrink: 0
    },

    backgroundIcon: {
        position: "absolute",
        bottom: -10,
        right: -5,
        opacity: 0.25
    },

    name: {
        fontSize: 16,
        fontWeight: "600",
        zIndex: 1
    }
})
