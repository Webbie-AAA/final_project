import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useContext, useEffect, useState } from 'react';

import Header from '@/components/Header';
import { UserContext } from '@/contexts/UserContext';
import { getCategoryTaskLogs } from '@/services/taskLogService';

import TotalTasksChart from '@/components/Stats/TotalTasksChart';
import PeriodSelector from '@/components/Stats/PeriodSelector';
import { TaskLog } from '@/Utils/statusUtils';
import { Period } from '@/Utils/statusUtils';

export default function StatsPage() {

    const { user } = useContext(UserContext);

    const [taskLogs, setTaskLogs] = useState<TaskLog[] | null>(null);
    const [error, setError] = useState(false);
    const [period, setPeriod] = useState<Period>('week');

    useEffect(() => {

        async function loadTaskLogs() {
            try {
                setError(false);

                const data = await getCategoryTaskLogs(user.user_id);

                setTaskLogs(data);

            } catch (error) {
                console.error('Failed to load stats:', error);
                setError(true);
            }
        }

        if (user) {
            loadTaskLogs();
        }

    }, [user]);

    return (
        <SafeAreaView style={styles.container}>

            <Header />

            <ScrollView>

                <Text style={styles.heading}>Statistics</Text>

                <PeriodSelector period={period} setPeriod={setPeriod}/>

                {error ? (
                    <Text>Failed to load statistics.</Text>
                ) : taskLogs !== null ? (
                    <TotalTasksChart taskLogs={taskLogs} period={period}
/>
                ) : (
                    <Text>Loading statistics...</Text>
                )}

            </ScrollView>

        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
        backgroundColor: '#F2F2F7'
    },
    heading: {
        fontSize: 28,
        fontWeight: '700',
        marginVertical: 12
    }
});