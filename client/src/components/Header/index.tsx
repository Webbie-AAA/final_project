
import { View, StyleSheet } from "react-native";
import { useTheme } from "react-native-paper";
import Streak from "../Streak";
import ProfileMenu from "../ProfileMenu";

export default function Header() {
    const theme = useTheme().colors;

    return (
        <View
            style={[
                styles.container,
                {
                    backgroundColor: theme.elevation.level2,
                    borderColor: theme.outlineVariant
                }
            ]}
        >
            <Streak />
            <ProfileMenu />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        height: 60,
        flexShrink: 0,
        flexDirection: "row",
        justifyContent: "flex-end",
        alignItems: "center",
        borderRadius: 12,
        borderWidth: 1,
        paddingHorizontal: 12,
        marginBottom: 16,
        gap: 12
    }
});
