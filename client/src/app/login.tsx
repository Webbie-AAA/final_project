import { useState } from 'react'
import { View, Text, TextInput, Button, Alert } from 'react-native'
import { router } from 'expo-router'
import { globalStyles } from '../styles/globalStyles'
import { loginUser } from '@/services/authService'

export default function Login() {
    const [visible, setVisibility] = useState(false)
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')

    const isValid = username.trim().length > 0 && password.length > 0

     async function handleLogin() {
      
    
            try {
                await loginUser(username, password)
                Alert.alert("Success", "User logged in successfully")
                router.replace('./Tabs/Home')
          
    
            } catch (error) {
                console.error("Login error:", error)
                Alert.alert("Error", error instanceof Error ? error.message : "Failed to login user")
            } 
        }

          
    return (
        <View style={globalStyles.container}>
            <Text style={globalStyles.title}>Login</Text>

            <Text style={globalStyles.subtitle}>
                Welcome back to Time Tide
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
                secureTextEntry={!visible}
                autoComplete="current-password"
            />

            <Button
                title={visible ? 'Hide Password' : 'Show Password'}
                onPress={() => setVisibility(prev => !prev)}
            />

            <Text>Password length: {password.length}</Text>

            <Button
                title="Log In"
                onPress={handleLogin}
                disabled={!isValid}
            />

            <Text>Don't have an account?</Text>

            <Button
                title="Sign Up"
                onPress={() => router.push('/register')}
            />
        </View>
    )
}