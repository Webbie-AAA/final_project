import { ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '@/components/Header';
export default function ChatbotTab() {
    
    
    
    return  (
        <SafeAreaView style={styles.container}>
    
          <Header />
        
        </SafeAreaView>
      );
    }
    
    const styles = StyleSheet.create({
      container: {
        flex: 1,
        padding: 16,
      },
    });;