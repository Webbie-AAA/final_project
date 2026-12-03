import * as SecureStore from 'expo-secure-store'

const API_URL = process.env.EXPO_PUBLIC_API_URL

export async function getSubcategories(categoryId: string) {
    const token = await SecureStore.getItemAsync('token')

    const response = await fetch(`${API_URL}/subcategories/${categoryId}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })

    if (!response.ok) {
        throw new Error('Failed to get subcategories')
    }

    return await response.json()
}