
import {
  BottomTabInset,
  MaxContentWidth,
  Spacing,
  Colors,
} from "@/constants/theme";

import { StyleSheet } from "react-native";
import { useTheme, MD3Theme } from "react-native-paper";
import { useMemo } from "react";

const createGlobalStyles = (theme: MD3Theme["colors"]) =>
  StyleSheet.create({

    safeArea: {
      flex: 1,
      paddingHorizontal: Spacing.four,
      alignItems: "center",
      gap: Spacing.three,
      paddingBottom: BottomTabInset + Spacing.three,
      maxWidth: MaxContentWidth,
    },

    heroSection: {
      alignItems: "center",
      justifyContent: "center",
      flex: 1,
      paddingHorizontal: Spacing.four,
      gap: Spacing.four,
    },

    code: {
      textTransform: "lowercase",
      fontFamily: "monospace",
      color: theme.primary,
      fontSize: 16,
    },

    stepContainer: {
      gap: Spacing.three,
      alignSelf: "stretch",
      paddingHorizontal: Spacing.three,
      paddingVertical: Spacing.four,
      borderRadius: Spacing.four,
    },

    buttonContainer: {
      flexDirection: "row",
      gap: Spacing.three,
    },

    container: {
      flex: 1,
      width: "100%",
      justifyContent: "center",
      alignItems: "center",
      padding: 24,
      gap: 16,
      backgroundColor: theme.background,
    },

    title: {
      fontSize: 36,
      fontWeight: "bold",
      marginBottom: 8,
      color: theme.primary,
      textAlign: "center",
    },

    subtitle: {
      fontSize: 18,
      lineHeight: 26,
      marginBottom: 24,
      color: theme.onSurfaceVariant,
      textAlign: "center",
    },

    input: {
      borderWidth: 1,
      borderColor: theme.outlineVariant,
      backgroundColor: theme.elevation.level1,
      color: theme.onSurface,
      padding: 12,
      marginBottom: 16,
      borderRadius: 8,
      fontSize: 18,
      width: "75%",
      maxWidth: 350,
    },

    button: {
      backgroundColor: theme.primary,
      paddingVertical: 12,
      borderRadius: 12,
      alignItems: "center",
      justifyContent: "center",
      width: 115,
    },

    buttonText: {
      color: theme.onPrimary,
      fontSize: 18,
      fontWeight: "bold",
    },

    link: {
      color: theme.primary,
      textDecorationLine: "none",
      fontSize: 18,
      fontWeight: "bold",
    },

    logo: {
      width: 150,
      height: 150,
      marginBottom: 16,
      backgroundColor: "transparent",
    },

    themeRow: {
      position: "absolute",
      top: 48,
      right: 24,
      flexDirection: "row",
      alignItems: "center",
      gap: Spacing.two,
    },

    passwordWrapper: {
      width: "75%",
      maxWidth: 350,
      justifyContent: "center",
      marginBottom: 16,
    },

    passwordInput: {
      width: "100%",
      maxWidth: undefined,
      marginBottom: 0,
      paddingRight: 44,
    },

    eyeButton: {
      position: "absolute",
      right: 12,
    },

    eyeIcon: {
      color: theme.onSurface,
      fontSize: 24,
    },

    menuOverlay: {
      flex: 1,
      justifyContent: "flex-end",
      alignItems: "flex-end",
    },

    menuBackground: {
      position: "absolute",
      top: 0,
      bottom: 0,
      left: 0,
      right: 0,
      backgroundColor: theme.backdrop,
    },

    menuContainer: {
      position: "absolute",
      bottom: 100,
      right: 20,
      width: 220,
      backgroundColor: theme.elevation.level3,
      borderRadius: 8,
      borderWidth: 1,
      borderColor: theme.outlineVariant,
      padding: 12,
      elevation: 5,
      shadowColor: theme.shadow,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.25,
      shadowRadius: 3.84,
    },

    menuItem: {
      paddingVertical: 10,
      paddingHorizontal: 12,
    },

    menuText: {
      fontSize: 18,
      fontWeight: "600",
      color: theme.onSurface,
    },

    picker: {
    width: "100%",
    color: theme.onSurface,
    backgroundColor: theme.elevation.level1,
    borderRadius: 12,
    },

    pickerItem: {
        color: theme.onSurface,
        fontSize: 18,
    },
      

  });

export const globalStyles = createGlobalStyles(Colors.light);

export const useGlobalStyles = () => {
  const theme = useTheme<MD3Theme>().colors;

  return useMemo(
    () => createGlobalStyles(theme),
    [theme]
  );
};
