const API_URL = process.env.EXPO_PUBLIC_API_URL

export async function getCategories() {
    const response = await fetch(`${API_URL}/categories`)

    if (!response.ok) {
        throw new Error('Failed to get categories')
    }

    return await response.json()
}