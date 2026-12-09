
import { useState, useContext, useRef, useMemo } from "react";
import {
    View,
    Text,
    Pressable,
    Modal,
    StyleSheet,
    Appearance,
    useColorScheme,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { UserContext } from "@/contexts/UserContext";
import { useTheme, MD3Theme } from "react-native-paper";

const MENU_WIDTH = 200;

export default function ProfileMenu() {

    const router = useRouter();
    const { logout } = useContext(UserContext);

    const theme = useTheme<MD3Theme>().colors;
    const scheme = useColorScheme();

    const styles = useMemo(
        () => createStyles(theme),
        [theme]
    );

    const [menuVisible, setMenuVisible] = useState(false);
    const [position, setPosition] = useState({ x: 0, y: 0 });

    const buttonRef = useRef<React.ComponentRef<typeof Pressable>>(null);

    function openMenu() {
        buttonRef.current?.measureInWindow((x, y, width, height) => {
            setPosition({
                x: Math.max(8, x + width - MENU_WIDTH),
                y: y + height + 8
            });

            setMenuVisible(true);
        });
    }

    function changeTheme(mode: "light" | "dark") {
        Appearance.setColorScheme(mode);
        setMenuVisible(false);
    }

    async function handleLogout() {
        try {
            await logout();
            setMenuVisible(false);
            router.dismissAll();
            router.replace("/");
        } catch (error) {
            console.error("Logout failed:", error);
        }
    }

    return (
        <View>
            <Pressable
                ref={buttonRef}
                onPress={openMenu}
                style={styles.profileButton}
                accessibilityRole="button"
                accessibilityLabel="Open profile menu"
            >
                <Ionicons
                    name="person-circle-outline"
                    size={36}
                    color={theme.onSurface}
                />
            </Pressable>

            <Modal
                visible={menuVisible}
                transparent
                animationType="fade"
                onRequestClose={() => setMenuVisible(false)}
            >
                <Pressable
                    style={styles.overlay}
                    onPress={() => setMenuVisible(false)}
                />

                <View style={[
                    styles.menu,
                    {
                        top: position.y,
                        left: position.x
                    }
                ]}>

                    {/* <Pressable
                        style={styles.menuItem}
                        onPress={() => setMenuVisible(false)}
                    >
                        <Ionicons
                            name="person-outline"
                            size={22}
                            color={theme.onSurface}
                        />
                        <Text style={styles.option}>Detail</Text>
                    </Pressable> */}

                    {/* <Pressable
                        style={styles.menuItem}
                        onPress={() => setMenuVisible(false)}
                    >
                        <Ionicons
                            name="settings-outline"
                            size={22}
                            color={theme.onSurface}
                        />
                        <Text style={styles.option}>Settings</Text>
                    </Pressable> */}

                    <View style={styles.divider} />

                    <Pressable
                        style={styles.menuItem}
                        onPress={() => changeTheme("light")}
                        accessibilityRole="button"
                        accessibilityState={{
                            selected: scheme === "light"
                        }}
                    >
                        <Ionicons
                            name="sunny-outline"
                            size={22}
                            color={theme.onSurface}
                        />

                        <Text style={styles.option}>
                            Light Mode
                        </Text>

                        {scheme === "light" && (
                            <Ionicons
                                name="checkmark"
                                size={20}
                                color={theme.primary}
                            />
                        )}
                    </Pressable>

                    <Pressable
                        style={styles.menuItem}
                        onPress={() => changeTheme("dark")}
                        accessibilityRole="button"
                        accessibilityState={{
                            selected: scheme === "dark"
                        }}
                    >
                        <Ionicons
                            name="moon-outline"
                            size={22}
                            color={theme.onSurface}
                        />

                        <Text style={styles.option}>
                            Dark Mode
                        </Text>

                        {scheme === "dark" && (
                            <Ionicons
                                name="checkmark"
                                size={20}
                                color={theme.primary}
                            />
                        )}
                    </Pressable>

                    <View style={styles.divider} />

                    <Pressable
                        style={styles.menuItem}
                        onPress={handleLogout}
                    >
                        <Ionicons
                            name="log-out-outline"
                            size={22}
                            color={theme.error}
                        />

                        <Text style={styles.logout}>
                            Log out
                        </Text>
                    </Pressable>

                </View>
            </Modal>
        </View>
    );
}

const createStyles = (theme: MD3Theme["colors"]) =>
    StyleSheet.create({

        profileButton: {
            width: 40,
            height: 40,
            justifyContent: "center",
            alignItems: "center"
        },

        overlay: {
            flex: 1
        },

        menu: {
            position: "absolute",
            width: MENU_WIDTH,
            backgroundColor: theme.elevation.level3,
            borderRadius: 12,
            borderWidth: 1,
            borderColor: theme.outlineVariant,
            padding: 8,
            elevation: 5,
            shadowColor: theme.shadow,
            shadowOpacity: 0.15,
            shadowRadius: 5,
            shadowOffset: {
                width: 0,
                height: 2
            }
        },

        menuItem: {
            flexDirection: "row",
            alignItems: "center",
            gap: 10,
            paddingVertical: 12,
            paddingHorizontal: 10,
            borderRadius: 8
        },

        option: {
            flex: 1,
            fontSize: 16,
            color: theme.onSurface
        },

        logout: {
            flex: 1,
            fontSize: 16,
            color: theme.error
        },

        divider: {
            height: 1,
            backgroundColor: theme.outlineVariant,
            marginVertical: 5
        }

    });
