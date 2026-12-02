const API_URL = process.env.EXPO_PUBLIC_API_URL

export async function getSubcategories(categoryId: string) {
    const response = await fetch(`${API_URL}/subcategories/${categoryId}`)

    if (!response.ok) {
        throw new Error('Failed to get subcategories')
    }

    return await response.json()
}