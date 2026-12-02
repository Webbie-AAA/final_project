import { useState } from 'react'
import {
  View, Text, TextInput, Button, Alert, Pressable,
  Switch, Appearance, useColorScheme, TouchableWithoutFeedback,
  Keyboard
} from 'react-native'
import { router } from 'expo-router'

import { globalStyles } from '../styles/globalStyles'
import { loginUser } from '@/services/authService'
import { MaterialIcons } from '@expo/vector-icons'
import { Colors } from '@/constants/theme'
import CustomButton from '@/components/CustomButton'

export default function Login() {
    const [visible, setVisibility] = useState(false)
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')

    const scheme = useColorScheme()
    const isDark = scheme === 'dark'
    const theme = Colors[isDark ? 'dark' : 'light']

    const toggleTheme = (value: boolean) => {
        Appearance.setColorScheme(value ? 'dark' : 'light')
    }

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

    const inputColors = {
        backgroundColor: theme.backgroundElement,
        borderColor: theme.backgroundSelected,
        color: theme.text,
    }

    return (
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={[globalStyles.container, { backgroundColor: theme.background }]}>
            <View style={globalStyles.themeRow}>
                <MaterialIcons
                    name={isDark ? 'dark-mode' : 'light-mode'}
                    size={22}
                    color={theme.textSecondary}
                />
                <Switch value={isDark} onValueChange={toggleTheme} />
            </View>

            <Text style={[globalStyles.title, { color: theme.text }]}>Login</Text>

            <Text style={[globalStyles.subtitle, { color: theme.textSecondary }]}>
                Welcome back to Time Tide
            </Text>

            <TextInput
                style={[globalStyles.input, inputColors]}
                placeholder="Username"
                placeholderTextColor={theme.textSecondary}
                value={username}
                onChangeText={setUsername}
                autoCapitalize="none"
                autoComplete="username"
                accessibilityLabel='Username'
            />
            <View style={globalStyles.passwordWrapper}>
            <TextInput
                style={[globalStyles.input, globalStyles.passwordInput, inputColors]}
                placeholder="Password"
                placeholderTextColor={theme.textSecondary}
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!visible}
                autoComplete="current-password"
                accessibilityLabel='Password'
            />

            <Pressable
            style={globalStyles.eyeButton}
            onPress={() => setVisibility(prev => !prev)}
            hitSlop={10}
            accessibilityRole='button'
            accessibilityLabel={visible ? 'Hide password': 'Show password'}
            >
                <MaterialIcons
                name={visible? 'visibility-off': 'visibility'}
                size={23}
                color={theme.textSecondary}
                />
            </Pressable>

            
            </View>
            <Text style={{ color: theme.textSecondary }}>Password length: {password.length}</Text>

            <CustomButton title="Log In" onPress={handleLogin} disabled={!isValid} />

            <Text style={{ color: theme.text }}>Don't have an account?</Text>
            <Pressable onPress={() => router.push('/register')}>
                <Text style={globalStyles.link}>Register</Text>
            </Pressable>
        </View>
        </TouchableWithoutFeedback>
    )
}