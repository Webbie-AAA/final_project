import { useState } from 'react'
import { View, Text, TextInput, Button, Alert } from 'react-native'
import { router } from 'expo-router'
import { globalStyles } from '../styles/globalStyles'

export default function Login() {
    const [visible, setVisibility] = useState(false)
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')

    const isValid = username.trim().length > 0 && password.length > 0

    const handleSubmit = () => {
        Alert.alert('Success', 'Form submitted successfully')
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
                onPress={handleSubmit}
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