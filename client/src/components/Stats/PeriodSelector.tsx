import { View, Text, Pressable, StyleSheet } from 'react-native';

export type Period = 'week' | 'month' | 'year';

type Props = {
    period: Period;
    setPeriod: (period: Period) => void;
};

export default function PeriodSelector({ period, setPeriod }: Props) {

    const periods: Period[] = ['week', 'month', 'year'];

    return (
        <View style={styles.container}>

            {periods.map(item => (
                <Pressable
                    key={item}
                    onPress={() => setPeriod(item)}
                    style={[
                        styles.button,
                        period === item && styles.selectedButton
                    ]}
                >
                    <Text style={[
                        styles.text,
                        period === item && styles.selectedText
                    ]}>
                        {item.charAt(0).toUpperCase() + item.slice(1)}
                    </Text>
                </Pressable>
            ))}

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        backgroundColor: '#E5E5EA',
        borderRadius: 12,
        padding: 4,
        marginVertical: 12
    },
    button: {
        flex: 1,
        alignItems: 'center',
        paddingVertical: 10,
        borderRadius: 9
    },
    selectedButton: {
        backgroundColor: '#FFFFFF'
    },
    text: {
        fontSize: 14,
        fontWeight: '500',
        color: '#636366'
    },
    selectedText: {
        color: '#000000',
        fontWeight: '600'
    }
});