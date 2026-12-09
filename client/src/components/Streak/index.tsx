
import { useState, useContext, useCallback } from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect } from "expo-router";
import { useTheme } from "react-native-paper";
import { UserContext } from "../../contexts/UserContext";
import { getStreak } from "../../services/taskLogService";

export default function Streak() {
    const theme = useTheme();

    const [streak, setStreak] = useState(0);
    const { user } = useContext(UserContext);

    const streakColor = theme.dark ? "#FFB74D" : "#A65300";
    const streakBackground = theme.dark ? "#493019" : "#FFF0E0";

    useFocusEffect(
        useCallback(() => {
            async function fetchStreak() {
                if (!user) {
                    setStreak(0);
                    return;
                }

                try {
                    const data = await getStreak();
                    setStreak(data.streak);
                } catch (error) {
                    console.error("Failed to get streak:", error);
                }
            }

            fetchStreak();
        }, [user])
    );

    return (
        <View
            style={[
                styles.container,
                { backgroundColor: streakBackground }
            ]}
        >
            <Ionicons
                name="flame"
                size={24}
                color={streakColor}
            />

            <Text
                style={[
                    styles.number,
                    { color: streakColor }
                ]}
            >
                {streak}
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        alignItems: "center",
        borderRadius: 20,
        paddingHorizontal: 12,
        height: 36,
        gap: 6
    },

    number: {
        fontSize: 18,
        fontWeight: "bold"
    }
});
