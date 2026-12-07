import { useState, useContext, useRef } from 'react';
import {View,Text,Pressable,Modal,StyleSheet} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { UserContext } from '@/contexts/UserContext';

export default function ProfileMenu() {

    const router = useRouter();
    const { logout } = useContext(UserContext);

    const [menuVisible, setMenuVisible] = useState(false);
    const [position, setPosition] = useState({ x: 0, y: 0 });

    const buttonRef = useRef<React.ComponentRef<typeof Pressable>>(null);

    function openMenu() {
        buttonRef.current?.measureInWindow((x, y, width, height) => {
            setPosition({
                x: x + width - 160,
                y: y + height + 8
            });

            setMenuVisible(true);
        });
    }

    async function handleLogout() {
        try {
            await logout();
            setMenuVisible(false);
            router.dismissAll();
            router.replace('/');
        } catch (error) {
            console.error('Logout failed:', error);
        }
    }

    return (
        <View>
            <Pressable
                ref={buttonRef}
                onPress={openMenu}
                style={styles.profileButton}
            >
                <Ionicons
                    name="person-circle-outline"
                    size={36}
                    color="#374151"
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
                    <Pressable
                        onPress={() => setMenuVisible(false)}
                    >
                        <Text style={styles.option}>Detail</Text>
                    </Pressable>

                    <Pressable
                        onPress={() => setMenuVisible(false)}
                    >
                        <Text style={styles.option}>Settings</Text>
                    </Pressable>

                    <Pressable onPress={handleLogout}>
                        <Text style={styles.logout}>Log out</Text>
                    </Pressable>
                </View>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    profileButton: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center'
    },
    overlay: {
        flex: 1
    },
    menu: {
        position: 'absolute',
        width: 160,
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#D0D0D0',
        padding: 8,
        elevation: 5,
        shadowColor: '#000000',
        shadowOpacity: 0.15,
        shadowRadius: 5,
        shadowOffset: {
            width: 0,
            height: 2
        }
    },
    option: {
        fontSize: 15,
        padding: 12,
        color: '#111827'
    },
    logout: {
        fontSize: 15,
        padding: 12,
        color: '#DC2626'
    }
});