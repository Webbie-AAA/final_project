
import { StyleSheet, View } from 'react-native'
import { PropsWithChildren } from 'react'

const ButtonsRow = ({ children }: PropsWithChildren) => {
  return (
    <View style={styles.container}>
      {children}
    </View>
  )
}

export default ButtonsRow

const styles = StyleSheet.create({
  container: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
})
