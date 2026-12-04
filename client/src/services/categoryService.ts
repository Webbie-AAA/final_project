const API_URL = process.env.EXPO_PUBLIC_API_URL

export async function getCategories() {
    const response = await fetch(`${API_URL}/categories`)

    if (!response.ok) {
        throw new Error('Failed to get categories')
    }

    return await response.json()
}

export async function addCategory(categoryName: string) {
    const response = await fetch(`${API_URL}/categories`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name: categoryName }),
    })

    const data = await response.json()

    if (!response.ok) {
        throw new Error(data.message || data.error || 'Failed to add category')
    }

    return data
}