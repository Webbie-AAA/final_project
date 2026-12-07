import { Stack } from 'expo-router';
import { UserProvider } from '@/contexts/UserContext';

export default function RootLayout() {
  return (
    <UserProvider>
    <Stack>
      <Stack.Screen
        name="index"
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="register"
        options={{ title: 'Sign Up' }}
      />

      <Stack.Screen
        name="login"
        options={{ title: 'Log In' }}
      />

      <Stack.Screen
        name="Tabs"
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="subcategory/[id]"
        options={{
          headerShown: true,
          headerTransparent: false,
        }}
      />
      <Stack.Screen
        name="chatbot/index"
        options={{ 
          title: 'Chatbot', 
          headerShown: true }}

        />
        <Stack.Screen
        name="timeSubmission/[id]"
        options={{headerShown: false,
          headerTransparent: false,
        }}
      />
        
        <Stack.Screen
        name="add-category"
        options={{
          title: 'Add Category',
          }}
        />
        
        <Stack.Screen
          name="add-subcategory"
          options={{
            title: 'Add Subcategory',
          }}
        />
        
        <Stack.Screen
          name="add-task"
          options={{
            title: 'Add Task',
          }}
        />


      <Stack.Screen
        name="timer"
        options={{
          headerShown: false,
          gestureEnabled: false,
        }}
      />

      
    </Stack>
    </UserProvider>
  );
}