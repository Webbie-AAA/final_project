import { useState, useContext } from "react";
import {
  Text,
  TextInput,
  Pressable,
  Alert,
  TouchableWithoutFeedback,
  Keyboard,
} from "react-native";
import { router } from "expo-router";
import { globalStyles } from "../styles/globalStyles";

import { registerUser } from "../services/authService";
import CustomButton from "../components/CustomButton";
import { ThemedView } from "@/components/themed-view";
import { UserContext } from "@/contexts/UserContext";

export default function Register() {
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
      <ThemedView style={globalStyles.container}>
        <Text style={globalStyles.title}>Create an account</Text>
        <Text style={globalStyles.subtitle}>
          Start managing your time with Time Tide!
        </Text>

        <TextInput
          style={globalStyles.input}
          placeholder="Username"
          placeholderTextColor="#a6b8d1"
          value={username}
          onChangeText={setUsername}
          autoCapitalize="none"
          autoComplete="username"
        />
        <TextInput
          style={globalStyles.input}
          placeholder="Password"
          placeholderTextColor="#a6b8d1"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          autoComplete="password"
        />
        <TextInput
          style={globalStyles.input}
          placeholder="Confirm Password"
          placeholderTextColor="#a6b8d1"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          secureTextEntry
          autoComplete="password"
        />
        <CustomButton
          title="Sign Up"
          onPress={handleRegister}
          loading={loading}
        />

        <Text style={globalStyles.subtitle}>
          Already have an account?{" "}
          <Pressable onPress={() => router.push("/login")}>
            <Text style={globalStyles.link}>Log in</Text>
          </Pressable>{" "}
          to continue.
        </Text>
      </ThemedView>
    </TouchableWithoutFeedback>
  );
}
