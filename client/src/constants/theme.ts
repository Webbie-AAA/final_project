/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://unistyl.es/), etc.
 */

import { Platform } from 'react-native';

export const Colors = {
  light: {
    "primary": "rgb(0, 104, 119)",
    "onPrimary": "rgb(255, 255, 255)",
    "primaryContainer": "rgb(164, 238, 255)",
    "onPrimaryContainer": "rgb(0, 31, 37)",
    "secondary": "rgb(0, 104, 123)",
    "onSecondary": "rgb(255, 255, 255)",
    "secondaryContainer": "rgb(175, 236, 255)",
    "onSecondaryContainer": "rgb(0, 31, 39)",
    "tertiary": "rgb(0, 105, 115)",
    "onTertiary": "rgb(255, 255, 255)",
    "tertiaryContainer": "rgb(149, 241, 255)",
    "onTertiaryContainer": "rgb(0, 31, 36)",
    "error": "rgb(186, 26, 26)",
    "onError": "rgb(255, 255, 255)",
    "errorContainer": "rgb(255, 218, 214)",
    "onErrorContainer": "rgb(65, 0, 2)",
    "background": "rgb(251, 252, 253)",
    "onBackground": "rgb(25, 28, 29)",
    "surface": "rgb(251, 252, 253)",
    "onSurface": "rgb(25, 28, 29)",
    "surfaceVariant": "rgb(219, 228, 231)",
    "onSurfaceVariant": "rgb(63, 72, 75)",
    "outline": "rgb(111, 121, 123)",
    "outlineVariant": "rgb(191, 200, 203)",
    "shadow": "rgb(0, 0, 0)",
    "scrim": "rgb(0, 0, 0)",
    "inverseSurface": "rgb(46, 49, 50)",
    "inverseOnSurface": "rgb(239, 241, 242)",
    "inversePrimary": "rgb(82, 215, 240)",
    "elevation": {
      "level0": "transparent",
      "level1": "rgb(238, 245, 246)",
      "level2": "rgb(231, 240, 242)",
      "level3": "rgb(223, 236, 238)",
      "level4": "rgb(221, 234, 237)",
      "level5": "rgb(216, 231, 234)"
    },
    "surfaceDisabled": "rgba(25, 28, 29, 0.12)",
    "onSurfaceDisabled": "rgba(25, 28, 29, 0.38)",
    "backdrop": "rgba(41, 50, 52, 0.4)"
  },
  dark: {
    "primary": "rgb(82, 215, 240)",
    "onPrimary": "rgb(0, 54, 63)",
    "primaryContainer": "rgb(0, 78, 90)",
    "onPrimaryContainer": "rgb(164, 238, 255)",
    "secondary": "rgb(87, 214, 246)",
    "onSecondary": "rgb(0, 54, 65)",
    "secondaryContainer": "rgb(0, 78, 93)",
    "onSecondaryContainer": "rgb(175, 236, 255)",
    "tertiary": "rgb(79, 216, 234)",
    "onTertiary": "rgb(0, 54, 61)",
    "tertiaryContainer": "rgb(0, 79, 87)",
    "onTertiaryContainer": "rgb(149, 241, 255)",
    "error": "rgb(255, 180, 171)",
    "onError": "rgb(105, 0, 5)",
    "errorContainer": "rgb(147, 0, 10)",
    "onErrorContainer": "rgb(255, 180, 171)",
    "background": "rgb(25, 28, 29)",
    "onBackground": "rgb(225, 227, 227)",
    "surface": "rgb(25, 28, 29)",
    "onSurface": "rgb(225, 227, 227)",
    "surfaceVariant": "rgb(63, 72, 75)",
    "onSurfaceVariant": "rgb(191, 200, 203)",
    "outline": "rgb(137, 146, 149)",
    "outlineVariant": "rgb(63, 72, 75)",
    "shadow": "rgb(0, 0, 0)",
    "scrim": "rgb(0, 0, 0)",
    "inverseSurface": "rgb(225, 227, 227)",
    "inverseOnSurface": "rgb(46, 49, 50)",
    "inversePrimary": "rgb(0, 104, 119)",
    "elevation": {
      "level0": "transparent",
      "level1": "rgb(28, 37, 40)",
      "level2": "rgb(30, 43, 46)",
      "level3": "rgb(31, 49, 52)",
      "level4": "rgb(32, 50, 54)",
      "level5": "rgb(33, 54, 59)"
    },
    "surfaceDisabled": "rgba(225, 227, 227, 0.12)",
    "onSurfaceDisabled": "rgba(225, 227, 227, 0.38)",
    "backdrop": "rgba(41, 50, 52, 0.4)"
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
