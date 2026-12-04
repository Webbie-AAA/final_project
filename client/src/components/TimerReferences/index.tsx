import { StyleSheet, Text, View } from 'react-native'
import { globalStyles } from '@/styles/globalStyles'
type TimeReferencesProps = {

    subCategoryName: string;
    taskName: string
}


const TimeReferences = (props: TimeReferencesProps) => {
  return (
    <>
    <View>
      <Text style={globalStyles.title}> Subcategory: </Text>
      <Text style={globalStyles.subtitle}>{props.subCategoryName}</Text>
    </View>
   
    </>
  )
}

export default TimeReferences

const styles = StyleSheet.create({
    
})