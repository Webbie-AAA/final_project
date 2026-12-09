/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://unistyl.es/), etc.
 */

import { Platform } from 'react-native';


export const Colors = {
  light: {
    primary: '#00658F',
    onPrimary: '#FFFFFF',
    primaryContainer: '#C4E7FF',
    onPrimaryContainer: '#001E30',

    secondary: '#42677D',
    onSecondary: '#FFFFFF',
    secondaryContainer: '#CBE6F7',
    onSecondaryContainer: '#102D3E',

    tertiary: '#53618F',
    onTertiary: '#FFFFFF',
    tertiaryContainer: '#DCE1FF',
    onTertiaryContainer: '#101B43',

    error: '#BA1A1A',
    onError: '#FFFFFF',
    errorContainer: '#FFDAD6',
    onErrorContainer: '#410002',

    background: '#F8F5EF',
    onBackground: '#17232D',

    surface: '#F7FAFD',
    onSurface: '#17232D',

    surfaceVariant: '#DCE9F2',
    onSurfaceVariant: '#425563',

    outline: '#718593',
    outlineVariant: '#C2D3DF',

    shadow: '#000000',
    scrim: '#000000',

    inverseSurface: '#293B49',
    inverseOnSurface: '#EDF5FC',
    inversePrimary: '#6AC2F1',

    elevation: {
      level0: 'transparent',
      level1: '#EFF6FC',
      level2: '#E6F1F9',
      level3: '#DFEDF7',
      level4: '#D9EAF6',
      level5: '#D2E7F4',
    },

    surfaceDisabled: 'rgba(23, 35, 45, 0.12)',
    onSurfaceDisabled: 'rgba(23, 35, 45, 0.38)',
    backdrop: 'rgba(16, 35, 50, 0.4)',
  },

  dark: {
    primary: '#6AC2F1',
    onPrimary: '#00344D',
    primaryContainer: '#004B70',
    onPrimaryContainer: '#C4E7FF',

    secondary: '#A9CDE3',
    onSecondary: '#173648',
    secondaryContainer: '#2B4D60',
    onSecondaryContainer: '#CBE6F7',

    tertiary: '#BAC5F5',
    onTertiary: '#25335D',
    tertiaryContainer: '#3B4975',
    onTertiaryContainer: '#DCE1FF',

    error: '#FFB4AB',
    onError: '#690005',
    errorContainer: '#93000A',
    onErrorContainer: '#FFDAD6',

    background: '#142638',
    onBackground: '#E0EAF2',

    surface: '#101820',
    onSurface: '#E0EAF2',

    surfaceVariant: '#2C3E4C',
    onSurfaceVariant: '#B9CAD8',

    outline: '#8599A8',
    outlineVariant: '#354957',

    shadow: '#000000',
    scrim: '#000000',

    inverseSurface: '#E0EAF2',
    inverseOnSurface: '#293B49',
    inversePrimary: '#00658F',

    elevation: {
      level0: 'transparent',
      level1: '#172530',
      level2: '#1C2D3B',
      level3: '#203545',
      level4: '#23394A',
      level5: '#273F52',
    },

    surfaceDisabled: 'rgba(224, 234, 242, 0.12)',
    onSurfaceDisabled: 'rgba(224, 234, 242, 0.38)',
    backdrop: 'rgba(0, 15, 26, 0.6)',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;
