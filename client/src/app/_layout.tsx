import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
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
        name="Tabs"
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="category/[id]"
        options={{
          headerShown: true,
          headerTransparent: false,
        }}
      />

      <Stack.Screen
        name="subcategory/[id]"
        options={{
          headerShown: true,
          headerTransparent: false,
        }}
      />

    </Stack>

    
  );
}