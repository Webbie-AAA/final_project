
import { StyleSheet, View } from 'react-native'
import { useTheme } from 'react-native-paper'
import { PropsWithChildren } from 'react'

const TimerCard = ({ children }: PropsWithChildren) => {
  const theme = useTheme()

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.colors.elevation.level2,
          borderColor: theme.colors.outlineVariant,
        }
      ]}
    >
      {children}
    </View>
  )
}

export default TimerCard

const styles = StyleSheet.create({
  container: {
    width: '100%',
    borderRadius: 28,
    borderWidth: 1,
    paddingHorizontal: 20,
    paddingVertical: 32,
    alignItems: 'center',
    gap: 24,
  },
})
