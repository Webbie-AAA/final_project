import { View, StyleSheet } from 'react-native';
import Streak from '../Streak';
import ProfileMenu from '../ProfileMenu';

export default function Header() {
    return (
        <View style={styles.container}>
            <Streak />
            <ProfileMenu />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        height: 60,
        flexShrink: 0,
        flexDirection: 'row',
        justifyContent: 'flex-end',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#D0D0D0',
        paddingHorizontal: 12,
        marginBottom: 16,
        gap: 12
    }
});