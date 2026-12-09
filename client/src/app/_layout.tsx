import { Stack } from "expo-router";
import { UserProvider } from "@/contexts/UserContext";
import { MD3DarkTheme, MD3LightTheme, PaperProvider } from "react-native-paper";

import {
  DarkTheme as NavigationDarkTheme,
  DefaultTheme as NavigationDefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";

import { useColorScheme } from "react-native";
import { Colors } from "../constants/theme";

const customLightTheme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    ...Colors.light,
  },
};

const customDarkTheme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    ...Colors.dark,
  },
};

const customNavigationLightTheme = {
  ...NavigationDefaultTheme,
  colors: {
    ...NavigationDefaultTheme.colors,
    primary: Colors.light.primary,
    background: Colors.light.background,
    card: Colors.light.surface,
    text: Colors.light.onSurface,
    border: Colors.light.outlineVariant,
    notification: Colors.light.error,
  },
};

const customNavigationDarkTheme = {
  ...NavigationDarkTheme,
  colors: {
    ...NavigationDarkTheme.colors,
    primary: Colors.dark.primary,
    background: Colors.dark.background,
    card: Colors.dark.surface,
    text: Colors.dark.onSurface,
    border: Colors.dark.outlineVariant,
    notification: Colors.dark.error,
  },
};

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  const paperTheme = isDark ? customDarkTheme : customLightTheme;

  const navigationTheme = isDark
    ? customNavigationDarkTheme
    : customNavigationLightTheme;

  return (
    <PaperProvider theme={paperTheme}>
      <ThemeProvider value={navigationTheme}>
        <UserProvider>
          <Stack
            screenOptions={{
              contentStyle: {
                backgroundColor: paperTheme.colors.background,
              },
              headerStyle: {
                backgroundColor: paperTheme.colors.surface,
              },
              headerTintColor: paperTheme.colors.onSurface,
            }}
          >
            <Stack.Screen name="index" options={{ headerShown: false }} />

            <Stack.Screen name="register" options={{ title: "Sign Up" }} />

            <Stack.Screen name="login" options={{ title: "Log In" }} />

            <Stack.Screen name="Tabs" options={{ headerShown: false }} />

            <Stack.Screen name="timer" options={{ headerShown: false }} />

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
                headerShown: true,
                title: "Chatbot",
              }}
            />

            <Stack.Screen
              name="Stats"
              options={{
                headerShown: true,
                title: "Stats",
              }}
            />

            <Stack.Screen
              name="add-category"
              options={{
                headerShown: true,
                title: "Add Category",
              }}
            />

            <Stack.Screen
              name="add-subcategory/[id]"
              options={{
                headerShown: true,
                title: "Add Subcategory",
              }}
            />

            <Stack.Screen
              name="add-task/[id]"
              options={{
                headerShown: true,
                title: "Add Task",
              }}
            />
          </Stack>
        </UserProvider>
      </ThemeProvider>
    </PaperProvider>
  );
}
