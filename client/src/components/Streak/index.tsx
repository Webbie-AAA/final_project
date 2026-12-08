import { useState, useContext, useCallback } from "react"
import { View, Text, StyleSheet } from "react-native"
import { Ionicons } from "@expo/vector-icons"
import { useFocusEffect } from "expo-router"
import { UserContext } from "../../contexts/UserContext"
import { getStreak } from "../../services/taskLogService"

export default function Streak() {
    const [streak, setStreak] = useState(0)
    const { user } = useContext(UserContext)

    useFocusEffect(
        useCallback(() => {
            async function fetchStreak() {
                if (!user) {
                    setStreak(0)
                    return
                }

                try {
                    const data = await getStreak()
                    setStreak(data.streak)
                } catch (error) {
                    console.error("Failed to get streak:", error)
                }
            }

            fetchStreak()
        }, [user])
    )

    return (
        <View style={styles.container}>
            <Ionicons
                name="flame"
                size={24}
                color="#FF9500"
            />
            <Text style={styles.number}>{streak}</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#FFF0E0",
        borderRadius: 20,
        paddingHorizontal: 12,
        height: 36,
        gap: 6
    },
    number: {
        fontSize: 16,
        fontWeight: "bold",
        color: "#FF9500"
    }
})