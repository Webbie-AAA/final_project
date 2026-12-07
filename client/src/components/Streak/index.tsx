import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function Streak() {
    return (
        <View style={styles.container}>
            <Ionicons
                name="flame"
                size={24}
                color="#F97316"
            />

            <Text style={styles.number}>9</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        height: 36,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#FFF0E0',
        borderRadius: 20,
        paddingHorizontal: 12,
        gap: 6
    },
    number: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#EA580C'
    }
});