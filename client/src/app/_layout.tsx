import { Stack } from 'expo-router';
import { UserProvider } from '@/contexts/UserContext';
import {
  adaptNavigationTheme,
  MD3DarkTheme,
  MD3LightTheme,
  PaperProvider,
} from 'react-native-paper';

import {
  DarkTheme as NavigationDarkTheme,
  DefaultTheme as NavigationDefaultTheme,
  ThemeProvider,
} from '@react-navigation/native';

import { useColorScheme } from 'react-native';
import merge from 'deepmerge';
import { Colors } from '../constants/theme';


const customLightTheme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    ...Colors.light,
  },
};

// Custom dark theme
const customDarkTheme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    ...Colors.dark,
  },
};

const { LightTheme, DarkTheme } = adaptNavigationTheme({
  reactNavigationLight: NavigationDefaultTheme as any,
  reactNavigationDark: NavigationDarkTheme as any,
  materialLight: customLightTheme as any,
  materialDark: customDarkTheme as any,
});


const CombinedLightTheme = merge(
  LightTheme,
  customLightTheme
);

const CombinedDarkTheme = merge(
  DarkTheme,
  customDarkTheme
);

export default function RootLayout() {
  const colorScheme = useColorScheme();

  const paperTheme =
    colorScheme === 'dark'
      ? CombinedDarkTheme
      : CombinedLightTheme;

  return (
    <PaperProvider theme={paperTheme}>
      <ThemeProvider value={paperTheme}>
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
        name="Chatbot/index"
        options={{
          headerShown: true,
          headerTransparent: true,
          title: 'Chatbot',
        }}
      />

            <Stack.Screen
              name="chatbot/index"
              options={{
                headerShown: true,
                title: 'Chatbot',
              }}
            />
          </Stack>
        </UserProvider>
      </ThemeProvider>
    </PaperProvider>
  );
}