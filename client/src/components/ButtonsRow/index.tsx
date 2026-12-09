import { StyleSheet, Text, View } from 'react-native'
import React, { ReactNode } from 'react'

type ButtonRowsProps = {
    children: ReactNode | ReactNode[]
}
const ButtonsRow = (props: ButtonRowsProps) => {
  return (
    <View style={styles.buttonsRow}>
     {props.children}
    </View>
  )
}

export default ButtonsRow

const styles = StyleSheet.create({
    buttonsRow : {
        flexDirection: 'row',
        alignSelf: 'stretch',
        justifyContent: 'space-between',
        marginTop: 25
    }
})