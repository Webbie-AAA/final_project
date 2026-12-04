const API_URL = process.env.EXPO_PUBLIC_API_URL
import * as SecureStore from 'expo-secure-store'

export async function getSubcategories(categoryId: string) {
    const response = await fetch(`${API_URL}/subcategories/${categoryId}`)

    if (!response.ok) {
        throw new Error('Failed to get subcategories')
    }

    return await response.json()
}

export async function addSubcategory(subcategoryName: string, categoryId: string) {
    const token = await SecureStore.getItemAsync('token')
    const response = await fetch(`${API_URL}/subcategories`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ name: subcategoryName, categoryId }),
    })

    const data = await response.json()

    if (!response.ok) {
        throw new Error(data.message || data.error || 'Failed to add subcategory')
    }

    return data
}