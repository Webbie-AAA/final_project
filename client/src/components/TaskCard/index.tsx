
import { Pressable, View, StyleSheet, Image } from "react-native";
import { ThemedText } from "@/components/themed-text";
import { useTheme } from "react-native-paper";


type Duration = {
    hours?: number;
    minutes?: number;
    seconds?: number;
};

type TaskCardProps = {
    title: string;
    averageTime: Duration | null;
    lastTime: Duration | null;
    lastDate: string | null;
    lastCompletion: number | null;
    onPress: () => void;
};

function formatDuration(duration: Duration | null) {
    if (!duration) {
        return "No data";
    }

    const hours = duration.hours || 0;
    const minutes = duration.minutes || 0;
    const seconds = duration.seconds || 0;

    if (hours > 0) {
        return `${hours}h ${minutes}m`;
    }

    return `${minutes}m ${Math.round(seconds)}s`;
}

export default function TaskCard({
    title,
    averageTime,
    lastTime,
    lastDate,
    lastCompletion,
    onPress,
}: TaskCardProps) {
  const theme = useTheme().colors;


    return (
        <Pressable
            style={[
                styles.container,
                {
                    backgroundColor: theme.elevation.level2,
                    borderColor: theme.outlineVariant,
                    shadowColor: theme.shadow
                }
            ]}
            onPress={onPress}
        >
            <View style={styles.content}>

                <ThemedText
                    style={[
                        styles.title,
                        { color: theme.onSurface }
                    ]}
                >
                    {title}
                </ThemedText>

                <ThemedText
                    style={[
                        styles.details,
                        { color: theme.onSurfaceVariant }
                    ]}
                >
                    Average: {formatDuration(averageTime)}
                </ThemedText>

                <ThemedText
                    style={[
                        styles.details,
                        { color: theme.onSurfaceVariant }
                    ]}
                >
                    Last: {formatDuration(lastTime)}
                    {lastDate
                        ? ` · ${new Date(lastDate).toLocaleDateString("en-GB")}`
                        : ""}
                </ThemedText>

                <ThemedText
                    style={[
                        styles.details,
                        { color: theme.onSurfaceVariant }
                    ]}
                >
                    Last completion: {lastCompletion !== null
                        ? `${lastCompletion}%`
                        : "No data"}
                </ThemedText>

            </View>

            <View style={styles.rightSection}>
    <Image
        source={require("@/assets/images/stopwatch.webp")}
        style={styles.stopwatch}
        resizeMode="contain"
    />

    <ThemedText
        style={[
            styles.arrow,
            { color: theme.primary }
        ]}
    >
        ›
    </ThemedText>
</View>

        </Pressable>
    );
}

const styles = StyleSheet.create({
    container: {
        width: "100%",
        marginBottom: 12,
        padding: 16,
        borderRadius: 12,
        borderWidth: 1,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },

    content: {
        flex: 1,
    },

    title: {
        fontSize: 18,
        fontWeight: "600",
        marginBottom: 6,
    },

    details: {
        fontSize: 16,
        marginBottom: 3,
    },

    rightSection: {
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
        marginLeft: 12,
    },

    stopwatch: {
        width: 55,
        height: 55,
    },

    arrow: {
        fontSize: 26,
    },
});