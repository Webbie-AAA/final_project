
import { StyleSheet, Text, View } from 'react-native'
import { useTheme } from 'react-native-paper'

type TimeReferencesProps = {
  type: string;
  type_name: string;
}

const TimeReferences = ({
  type,
  type_name
}: TimeReferencesProps) => {

  const theme = useTheme()
  const isTask = type.toLowerCase() === 'task'

  return (
    <View style={styles.container}>
      <Text
        style={[
          styles.label,
          { color: theme.colors.primary }
        ]}
      >
        {type.toUpperCase()}
      </Text>

      <Text
        style={[
          styles.title,
          isTask && styles.taskTitle,
          { color: theme.colors.onBackground }
        ]}
      >
        {type_name}
      </Text>
    </View>
  )
}

export default TimeReferences

const styles = StyleSheet.create({
  container: {
    width: '100%',
    gap: 6,
  },
  label: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.4,
  },
  title: {
    fontSize: 20,
    fontWeight: '500',
    lineHeight: 26,
  },
  taskTitle: {
    fontSize: 28,
    fontWeight: '700',
    lineHeight: 34,
    letterSpacing: -0.8,
  },
})
