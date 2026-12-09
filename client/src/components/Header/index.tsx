
import { View, StyleSheet, Image } from "react-native";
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
                    backgroundColor: theme.background,
                }
            ]}
        >
            <Image source={require("../../../assets/images/time-tide-logo.png")} style={{ width: 35, height: 35, position: "absolute", left: 12 }} />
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
        paddingHorizontal: 12,
        marginBottom: 16,
        gap: 12
    }
});
