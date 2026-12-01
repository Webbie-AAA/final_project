import AppTabs from "../components/app-tabs";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="register" options={{ title: 'Sign Up' }} />
    </Stack>
  )
}
