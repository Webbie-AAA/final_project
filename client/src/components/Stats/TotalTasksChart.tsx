import { View, Text, StyleSheet, useWindowDimensions } from 'react-native';
import { BarChart } from 'react-native-gifted-charts';
import { tasksPerCategory, TaskLog, Period } from '@/Utils/statusUtils'

type Props = {
    taskLogs: TaskLog[];
    period: Period;
};

export default function TotalTasksChart({ taskLogs,period }: Props) {

    const { width } = useWindowDimensions();

    const {
        stackData,
        categories,
        colours,
        totalTasks
    } = tasksPerCategory(taskLogs,period);


    const chartData = stackData.map((item, index) => ({
        ...item,
        label: period === 'month'
            ? (index % 5 === 0 ? item.label : '')
            : item.label
    }));

    return (
        <View style={styles.container}>

            <Text style={styles.title}>Total Tasks</Text>

            <Text style={styles.total}>{totalTasks}</Text>

            <Text style={styles.subtitle}>Tasks logged this {period} </Text>

            {totalTasks > 0 ? (
                <BarChart
                    stackData={chartData}
                    width={width - 100}
                    height={180}
                    barWidth={
                        period === 'week' ? 22 :
                        period === 'month' ? 5 : 12
                    }
                    adjustToWidth
                    barBorderRadius={4}
                    noOfSections={4}
                    yAxisThickness={0}
                    xAxisThickness={1}
                    xAxisColor="#E5E5EA"
                    rulesColor="#E5E5EA"
                    rulesType="solid"
                    xAxisLabelTextStyle={{ fontSize: 10 }}
                    hideOrigin
                    disableScroll
                />
            ) : (
                <Text style={styles.subtitle}>
                    Tasks logged this {period}
                </Text>
            )}

            <View style={styles.legend}>
                {categories.map((category, index) => (
                    <View key={category} style={styles.legendItem}>

                        <View style={[
                            styles.dot,
                            {
                                backgroundColor:
                                    colours[index % colours.length]
                            }
                        ]} />

                        <Text style={styles.legendText}>
                            {category}
                        </Text>

                    </View>
                ))}
            </View>

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 16,
        marginVertical: 12
    },
    title: {
        fontSize: 20,
        fontWeight: '600'
    },
    total: {
        fontSize: 36,
        fontWeight: '700',
        marginTop: 12
    },
    subtitle: {
        fontSize: 14,
        color: '#8E8E93',
        marginBottom: 20
    },
    legend: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
        marginTop: 20
    },
    legendItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6
    },
    dot: {
        width: 10,
        height: 10,
        borderRadius: 5
    },
    legendText: {
        fontSize: 12,
        color: '#636366'
    }
});