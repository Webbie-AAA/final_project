import { View, StyleSheet } from 'react-native'
import { WebView } from 'react-native-webview'

export default function StatsPage(){
    return (
        <View style={styles.container}>
            <WebView source={require('../../../data/data-visulisation/graphs/index.html')} javaScriptEnabled = {true} domStorageEnabled = {true}></WebView>
        </View>
    )
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  }
})