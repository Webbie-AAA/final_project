import * as Device from "expo-device";
import { Platform, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { BottomTabInset, MaxContentWidth, Spacing } from "@/constants/theme";
import CustomButton from "../components/CustomButton";
import { globalStyles } from "../styles/globalStyles";
import Timer from '@/components/Timer'


function getDevMenuHint() {
  if (Platform.OS === "web") {
    return <ThemedText type="small">use browser devtools</ThemedText>;
  }
  if (Device.isDevice) {
    return (
      <ThemedText type="small">
        shake device or press <ThemedText type="code">m</ThemedText> in terminal
      </ThemedText>
    );
  }
  const shortcut = Platform.OS === "android" ? "cmd+m (or ctrl+m)" : "cmd+d";
  return (
    <ThemedText type="small">
      press <ThemedText type="code">{shortcut}</ThemedText>
    </ThemedText>
  );
}

export default function HomeScreen() {
  return (
    <ThemedView style={globalStyles.container}>
      <SafeAreaView style={globalStyles.safeArea}>
        <ThemedView style={globalStyles.heroSection}>
          <ThemedText type="title" style={globalStyles.title}>
            Welcome to Time Tide
          </ThemedText>

      
          
          <ThemedText type="subtitle" style={globalStyles.subtitle}>
            Want to get started? {"\n"} Create an account or log in to continue.
          </ThemedText>

          <CustomButton
            title="Register"
            onPress={() => router.push("/register")}
          />

          <CustomButton
            title="Log In"
            onPress={() => router.push("/login")}
          />

        </ThemedView>
      </SafeAreaView>
    </ThemedView>
  );
}
