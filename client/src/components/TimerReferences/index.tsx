import { StyleSheet, Text, View } from 'react-native'
import { globalStyles } from '@/styles/globalStyles'
type TimeReferencesProps = {
    type: string;
    type_name: any;
    

}


const TimeReferences = (props: TimeReferencesProps) => {
  return (
    <>
    <View>
      <Text style={globalStyles.subtitle}> {props.type} </Text>
      <Text style={globalStyles.title}>{props.type_name}</Text>
    </View>
   
    </>
  )
}

export default TimeReferences

const styles = StyleSheet.create({
    
})