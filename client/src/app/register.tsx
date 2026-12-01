import { useState } from 'react'
import { View, Text, TextInput, Pressable, Alert, ActivityIndicator } from 'react-native'
import { router } from 'expo-router'
import { globalStyles } from '../styles/globalStyles'
import CustomButton from '@/components/CustomButton'

import { registerUser } from '../services/authService'

export default function Register() {
    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")
    const [loading, setLoading] = useState(false)

    async function handleRegister() {
        if (!username || !password || !confirmPassword) {
            Alert.alert("Error", "Please fill in all fields")
            return
        }

        if (password !== confirmPassword) {
            Alert.alert("Error", "Passwords do not match")
            return
        }

        setLoading(true)

        try {
            await registerUser(username, password)
            Alert.alert("Success", "User registered successfully")
            router.replace('./Tabs/Home')

        } catch (error) {
            console.error("Registration error:", error)
            Alert.alert("Error", error instanceof Error ? error.message : "Failed to register user")
        } finally {
            setLoading(false)
        }
    }

    return (
        <View style={globalStyles.container}>
            <Text style={globalStyles.title}>Create Account</Text>
            <Text style={globalStyles.subtitle}>
                Start managing your time with ...
            </Text>
        
            <TextInput
                style={globalStyles.input}
                placeholder="Username"
                value={username}
                onChangeText={setUsername}
                autoCapitalize="none"
                autoComplete="username"
            />
            <TextInput
                style={globalStyles.input}
                placeholder="Password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                autoComplete="password"
            />
            <TextInput
                style={globalStyles.input}
                placeholder="Confirm Password"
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
        
            {/* <Pressable onPress={() => router.replace("/login")}>
                <Text style={{color: 'black'}}>
                    Already have an account? <Text style={{color: 'blue'}}>Log In</Text>
                </Text>
            </Pressable> */}
        </View>
    )
}
// globalStyles.loginText
// globalStyles.loginLink