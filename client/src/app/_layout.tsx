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
        name="Login"
        options={{ title: 'Sign In' }}
      />

      <Stack.Screen
        name="Tabs"
        options={{ headerShown: false }}
      />
    </Stack>
  );
}