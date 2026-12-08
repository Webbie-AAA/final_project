import * as Device from "expo-device";
import { Platform, Image, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import { ThemedText } from "@/components/themed-text";
import CustomButton from "../components/CustomButton";
import { globalStyles } from "../styles/globalStyles";
import {useTheme} from "react-native-paper"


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
  const theme = useTheme()
  return (
    <View style={globalStyles.container}>
      <SafeAreaView style={globalStyles.safeArea}>
        <View style={globalStyles.heroSection}>
          <Image
            source={require("../../assets/images/time-tide-logo.png")}
            style={globalStyles.logo}
            resizeMode="contain"
          />
          <ThemedText type="title" style={globalStyles.title}>
            Welcome to Time Tide {"\n"}
            <ThemedText type="code" style={globalStyles.code}>
              Plan your day, keep the flow. {"\n"}
            </ThemedText>
            <ThemedText type="subtitle" style={globalStyles.subtitle}>
              Want to get started? {"\n"} Create an account or log in to
              continue ↓
            </ThemedText>
          </ThemedText>

          <View style={globalStyles.buttonContainer}>
            <CustomButton
              title="Sign Up"
              onPress={() => router.push("/register")}
            />

            <CustomButton
              title="Log In"
              onPress={() => router.push("/login")}
            />
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
}
