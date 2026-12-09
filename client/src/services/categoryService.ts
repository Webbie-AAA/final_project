import * as SecureStore from 'expo-secure-store'
const API_URL = process.env.EXPO_PUBLIC_API_URL

export async function getCategories() {
    const token = await SecureStore.getItemAsync('token')

    const response = await fetch(`${API_URL}/categories`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })

    if (!response.ok) {
        throw new Error('Failed to get categories')
    }

    return await response.json()
}

export async function updateCategory(categoryId: number, name: string) {
    const token = await SecureStore.getItemAsync('token')

    const response = await fetch(`${API_URL}/categories/${categoryId}`, {
        method: 'PATCH',
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ name })
    })

   if (!response.ok) {
    console.log('Status:', response.status)
    console.log('Response:', await response.text())

    throw new Error('Failed to update category')
    }

    return await response.json()
}

export async function deleteCategory(categoryId: number) {
    const token = await SecureStore.getItemAsync('token')

    const response = await fetch(`${API_URL}/categories/${categoryId}`, {
        method: 'DELETE',
        headers: {
            Authorization: `Bearer ${token}`
        }
    })

    if (!response.ok) {
        throw new Error('Failed to delete category')
    }

    return await response.json()
} 

export async function addCategory(categoryName: string) {
    const token = await SecureStore.getItemAsync('token')

    const response = await fetch(`${API_URL}/categories`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ name: categoryName }),
    })

    const data = await response.json()

    if (!response.ok) {
        throw new Error(data.message || data.error || 'Failed to add category')
    }

    return data
}