import * as SecureStore from 'expo-secure-store'

const API_URL = process.env.EXPO_PUBLIC_API_URL

export async function getTasks(subcategoryId: string) {
    const token = await SecureStore.getItemAsync('token')

    const response = await fetch(`${API_URL}/tasks/${subcategoryId}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })

    if (!response.ok) {
        throw new Error('Failed to get tasks')
    }

    return await response.json()
}