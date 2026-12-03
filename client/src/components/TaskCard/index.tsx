import { Pressable, View, StyleSheet, Image } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import {router} from 'expo-router';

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
    return 'No data';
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
  return (
    <Pressable style={styles.container} onPress={()=>{
      router.push({
        pathname: '/timer'
      })
    }}>
      <View style={styles.content}>
        <ThemedText style={styles.title}>
          {title}
        </ThemedText>

        <ThemedText style={styles.details}>
          Average: {formatDuration(averageTime)}
        </ThemedText>

        <ThemedText style={styles.details}>
          Last: {formatDuration(lastTime)}
          {lastDate? ` · ${new Date(lastDate).toLocaleDateString('en-GB')}`: ''}
        </ThemedText>
        <ThemedText style={styles.details}>
          Last completion: {lastCompletion !== null? `${lastCompletion}%`: 'No data'}
        </ThemedText>
      </View>

      <ThemedText style={styles.arrow}>›</ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginBottom: 12,
    padding: 16,
    backgroundColor: 'white',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: 'black',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: '500',
    color: 'black',
    marginBottom: 6,
  },
  details: {
    fontSize: 13,
    color: '#666666',
    marginBottom: 3,
  },
  arrow: {
    fontSize: 22,
    color: 'black',
  },
});