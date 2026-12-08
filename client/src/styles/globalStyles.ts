import { BottomTabInset, MaxContentWidth, Spacing } from "@/constants/theme";
import { Background } from "expo-router/build/react-navigation/index.js";
import { StyleSheet } from "react-native";

export const globalStyles = StyleSheet.create({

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
    color: "#6ac2f1",
    fontSize: 14,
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
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 8,
    color: "#3577d9",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 24,
    color: "#6FB5E8",
    textAlign: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: "#cbd5e1",
    backgroundColor: "white",
    padding: 12,
    marginBottom: 16,
    borderRadius: 8,
    fontSize: 16,
    width: "75%",
    maxWidth: 350,
  },
  button: {
    backgroundColor: "#2A6FB0",
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    width: 115,
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
  link: {
    color: "#09a5ed",
    textDecorationLine: "none",
    fontSize: 16,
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
        backgroundColor: "rgba(0, 0, 0, 0.5)",
    },
    menuContainer: {
        position: "absolute",
        bottom: 100,
        right: 20,
        width: 220,
        backgroundColor: "white",
        borderRadius: 8,
        borderWidth: 1,
        borderColor: "#ccc",
        padding: 12,
        elevation: 5,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
    },
    menuItem: {
        paddingVertical: 10,
        paddingHorizontal: 12,
    },
    menuText: {
        fontSize: 16,
        fontWeight: "bold",
        color: "#333",
    },
    picker: {
        width: "100%"
    }
});
