import { useState, useContext } from "react";
import {Text,TextInput,Pressable,Alert,TouchableWithoutFeedback,Keyboard, View} from "react-native";
import { router } from "expo-router";
import { globalStyles } from "../styles/globalStyles";
import { useTheme } from 'react-native-paper';
import PasswordInput from "@/components/PasswordInput";

import { registerUser } from "../services/authService";
import CustomButton from "../components/CustomButton";
import { UserContext } from "@/contexts/UserContext";
import { MaterialIcons } from '@expo/vector-icons'

export default function Register() {
  const theme = useTheme().colors;
  const {register} = useContext(UserContext)
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleRegister() {
    if (!username || !password || !confirmPassword) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert("Error", "Passwords do not match");
      return;
    }

    setLoading(true);

    try {
      await register(username, password);
      router.replace("/Tabs/Home");
    } catch (error) {
      console.error("Registration error:", error);
      Alert.alert(
        "Error",
        error instanceof Error ? error.message : "Failed to register user",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View
            style={[
                globalStyles.container,
                { backgroundColor: theme.background }
            ]}
        >
              <Text style={[
                  globalStyles.title,
                  { color: theme.primary }
              ]}>
                  Create an account
              </Text>

            <Text style={[
                globalStyles.subtitle,
                { color: theme.primary }
            ]}>
                Start managing your time with Time Tide!
            </Text>

            <TextInput
                style={[
                    globalStyles.input,
                    {
                        backgroundColor: theme.elevation.level1,
                        color: theme.onSurface,
                        borderColor: theme.outlineVariant
                    }
                ]}
                placeholder="Username"
                placeholderTextColor={theme.onSurfaceVariant}
                selectionColor={theme.primary}
                value={username}
                onChangeText={setUsername}
                autoCapitalize="none"
                autoComplete="username"
            />

            <PasswordInput
                value={password}
                onChangeText={setPassword}
                autoComplete="new-password"
            />

            <PasswordInput
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                placeholder="Confirm Password"
                autoComplete="new-password"
            />

            <CustomButton
                title="Sign Up"
                onPress={handleRegister}
                loading={loading}
            />

            <Text
                style={[
                    globalStyles.subtitle,
                    { color: theme.onSurfaceVariant }
                ]}
            >
                Already have an account?{" "}

                <Pressable onPress={() => router.push("/login")}>
                    <Text
                        style={[
                            globalStyles.link,
                            { color: theme.primary }
                        ]}
                    >
                        Log in
                    </Text>
                </Pressable>{" "}

                to continue.
            </Text>
        </View>
      </TouchableWithoutFeedback>

);

}
